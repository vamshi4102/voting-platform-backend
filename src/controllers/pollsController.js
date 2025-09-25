import Polls from "../models/Polls.js";
import Vote from "../models/Votes.js";

// create a poll
export const createPoll = async (req, res) => {
  try {
    const { title, description, options } = req.body;
    if (!title || !options || !Array.isArray(options) || options.length < 2) {
      return res.json({ success: false, message: "all fields are required" });
    }
    // ["option1 ","option 2"] => [{text:"option 1"},"votes":0]
    const formatOptions = options.map((option) => ({
      text: option,
      votes: 0,
    }));

    const poll = await Polls.create({
      title,
      description,
      options: formatOptions,
      author: req?.user?._id,
    });
    res.json({ success: true, message: "Poll created successfully!", poll });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// read polls

export const getPolls = async (req, res) => {
  try {
    let { limit } = req.query;

    limit = parseInt(limit);
    if (!limit || isNaN(limit)) limit = 10;
    if (limit > 50) limit = 50;

    // get posts from db
    const posts = await Polls.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("author", "name _id");

    // isVoted
    const postsWithVote = await Promise.all(
      posts?.map(async (poll) => {
        const pollObj = poll.toObject();
        const isVoted = await getUserVoteForPoll(poll?._id, req?.user?._id);

        // total votes
        const totalVotes = pollObj.options.reduce(
          (sum, opt) => sum + opt.votes,
          0
        );

        // add percentage for each option
        const optionWithPercentage = pollObj.options.map((opt) => {
          const percentage =
            totalVotes > 0 ? (opt.votes / totalVotes) * 100 : 0;

          return {
            ...opt,
            percentage: Math.round(percentage),
          };
        });
        return {
          ...pollObj,
          isVoted,
          options: optionWithPercentage,
        };
      })
    );
    // votes percentage
    res.json({
      success: true,
      message: "posts loaded!",
      posts: postsWithVote,
      totalPosts: postsWithVote?.length,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// polls by id

const getUserVoteForPoll = async (pollId, userId) => {
  const isVoted = await Vote.findOne({poll:pollId,user:userId}).lean();
  return isVoted ? isVoted?.optionId : null;
};
