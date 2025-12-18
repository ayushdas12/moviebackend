import express from "express";
import {
  getMovies,
  getSortedMovies,
  searchMovies,
  addMovie,
  updateMovie,
  deleteMovie
} from "../../controllers/movieController.js";

import { protect } from "../middleware/auth.js";
import { adminOnly } from "../middleware/admin.js";

const router = express.Router();

/* PUBLIC */
router.get("/", getMovies);
router.get("/sorted", getSortedMovies);
router.get("/search", searchMovies);

/* ADMIN ONLY */
router.post("/", protect, adminOnly, addMovie);
router.put("/:id", protect, adminOnly, updateMovie);
router.delete("/:id", protect, adminOnly, deleteMovie);

export default router;

