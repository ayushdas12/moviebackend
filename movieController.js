import Movie from "../server/models/Movie.js";

/* GET /movies */
export const getMovies = async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
};

/* GET /movies/sorted */
export const getSortedMovies = async (req, res) => {
  const { by } = req.query;
  const sortMap = {
    name: "title",
    rating: "rating",
    release: "releaseDate",
    duration: "duration"
  };
  const movies = await Movie.find().sort(sortMap[by]);
  res.json(movies);
};

/* GET /movies/search */
export const searchMovies = async (req, res) => {
  const { q } = req.query;
  const movies = await Movie.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } }
    ]
  });
  res.json(movies);
};

/* ADMIN ONLY */
export const addMovie = async (req, res) => {
  const movie = await Movie.create(req.body);
  res.status(201).json(movie);
};

export const updateMovie = async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(movie);
};

export const deleteMovie = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: "Movie deleted" });
};
