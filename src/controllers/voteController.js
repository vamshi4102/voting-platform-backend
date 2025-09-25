import Polls from "../models/Polls.js";
import Vote from "../models/Votes.js";
export const InsertVote = async (req, res) => {
  try {
    const { pollId, optionId } = req.body;
    const userId = req.user?.id;
    // check if poll available
    const poll = await Polls.findById(pollId);
    if (!poll) {
      return res.json({ success: false, message: "Poll not found!" });
    }
    // insert that vote
    const vote = Vote({
      poll: pollId,
      user: userId,
      optionId,
    });

    await vote.save();
    const updatePoll = await Polls.findOneAndUpdate(
      {
        _id: pollId,
        "options._id": optionId,
      },
      { $inc: { "options.$.votes": 1 } },
      { new: true }
    );
    return res.json({
      success: true,
      message: "Voted Successfully!",
      poll: updatePoll,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
