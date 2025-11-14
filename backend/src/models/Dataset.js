import mongoose from "mongoose";

const datasetSchema = new mongoose.Schema({
  name: String,
  collectionName: String,
  documents: Array,
});

export default mongoose.model("Dataset", datasetSchema);
