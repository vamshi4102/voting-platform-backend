import mongoose from "mongoose";

const pollSchema = new mongoose.Schema({
  title: { type: String, require: true },
  description: { type: String },
  options: [
    {
      text: { type: String, require: true },
      votes: { type: Number, require: false, default: 0 },
    },
  ],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
},{timestamps:true});

const Polls = mongoose.model("Polls",pollSchema);
export default Polls;