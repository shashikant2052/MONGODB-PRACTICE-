import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  title: String,
  difficulty: String,
  dataset: { type: mongoose.Schema.Types.ObjectId, ref: "Dataset" },
  prompt: String,
  expectedResult: Array
});

export default mongoose.model("Question", questionSchema);
