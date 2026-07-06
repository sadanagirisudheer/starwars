const Planet = require("../models/Planet");

// CREATE Planet
const createPlanet = async (req, res) => {
  try {
    const planet = await Planet.create(req.body);

    res.status(201).json({
      success: true,
      data: planet,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET All Planets
const getPlanets = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    const skip = (page - 1) * limit;

    const planets = await Planet.find(query)
      .skip(skip)
      .limit(Number(limit));

    const total = await Planet.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: planets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET Single Planet
const getPlanet = async (req, res) => {
  try {
    const planet = await Planet.findById(req.params.id);

    if (!planet) {
      return res.status(404).json({
        success: false,
        message: "Planet not found",
      });
    }

    res.status(200).json({
      success: true,
      data: planet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE Planet
const updatePlanet = async (req, res) => {
  try {
    const planet = await Planet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!planet) {
      return res.status(404).json({
        success: false,
        message: "Planet not found",
      });
    }

    res.status(200).json({
      success: true,
      data: planet,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE Planet
const deletePlanet = async (req, res) => {
  try {
    const planet = await Planet.findByIdAndDelete(req.params.id);

    if (!planet) {
      return res.status(404).json({
        success: false,
        message: "Planet not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Planet deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPlanet,
  getPlanets,
  getPlanet,
  updatePlanet,
  deletePlanet,
};