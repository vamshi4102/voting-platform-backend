import mongoose from "mongoose";

const voteSchema = new mongoose.Schema({
  poll: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Polls",
    require: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  optionId:{
    type:String,
    require:true
  }
},{timestamps:true});

voteSchema.index({poll:1,user:1},{unique:true});

const Vote = mongoose.model("Vote",voteSchema);
export default Vote;