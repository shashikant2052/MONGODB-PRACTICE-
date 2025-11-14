import Dataset from "../models/Dataset.js";
import Question from "../models/Question.js";
import { connectDB } from "../config/db.js";

const runSeed = async () => {
  await connectDB();

  await Dataset.deleteMany();
  await Question.deleteMany();

  const movies = await Dataset.create({
    name: "Movies Dataset",
    collectionName: "movies",
    documents: [
      { title: "Inception", rating: 8.8, year: 2010 },
      { title: "Interstellar", rating: 8.6, year: 2014 },
    ],
  });

  await Question.create({
    title: "Find movies released after 2012",
    difficulty: "easy",
    dataset: movies._id,
    prompt: `db.movies.find({ year: { $gt: 2012 } })`,
    expectedResult: [{ title: "Interstellar", rating: 8.6, year: 2014 }]
  });

  console.log("Database Seeded Successfully!");
  process.exit();
};

runSeed();
