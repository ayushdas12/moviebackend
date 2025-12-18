// models/Movie.js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: Number,
    rating: Number,
    duration: Number, // minutes
    description: String,
    poster: String,
    imdbId: String, // optional id from source
  },
  { timestamps: true }
);

export default mongoose.model("Movie", movieSchema);
