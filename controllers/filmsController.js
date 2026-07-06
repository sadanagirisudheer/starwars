const Film = require("../models/Film");

// CREATE Film
const createFilm = async (req, res) => {
  try {
    const film = await Film.create(req.body);
    res.status(201).json({ success: true, data: film });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET All Films
const getFilms = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    let query = {};

    if (search) query.title = { $regex: search, $options: "i" };

    const skip = (page - 1) * limit;

    const films = await Film.find(query).skip(skip).limit(Number(limit));
    const total = await Film.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: films,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET Single Film
const getFilm = async (req, res) => {
  try {
    const film = await Film.findById(req.params.id);

    if (!film)
      return res.status(404).json({ success: false, message: "Film not found" });

    res.status(200).json({ success: true, data: film });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE Film
const updateFilm = async (req, res) => {
  try {
    const film = await Film.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!film)
      return res.status(404).json({ success: false, message: "Film not found" });

    res.status(200).json({ success: true, data: film });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE Film
const deleteFilm = async (req, res) => {
  try {
    const film = await Film.findByIdAndDelete(req.params.id);

    if (!film)
      return res.status(404).json({ success: false, message: "Film not found" });

    res.status(200).json({ success: true, message: "Film deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createFilm, getFilms, getFilm, updateFilm, deleteFilm };