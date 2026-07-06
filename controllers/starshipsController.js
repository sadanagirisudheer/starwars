const Starship = require("../models/Starship");

// CREATE
const createStarship = async (req, res) => {
  try {
    const starship = await Starship.create(req.body);
    res.status(201).json({ success: true, data: starship });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET ALL
const getStarships = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    const skip = (page - 1) * limit;

    const starships = await Starship.find(query)
      .skip(skip)
      .limit(Number(limit));

    const total = await Starship.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: starships,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ONE
const getStarship = async (req, res) => {
  try {
    const starship = await Starship.findById(req.params.id);

    if (!starship) {
      return res.status(404).json({
        success: false,
        message: "Starship not found",
      });
    }

    res.status(200).json({ success: true, data: starship });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE
const updateStarship = async (req, res) => {
  try {
    const starship = await Starship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!starship) {
      return res.status(404).json({
        success: false,
        message: "Starship not found",
      });
    }

    res.status(200).json({ success: true, data: starship });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE
const deleteStarship = async (req, res) => {
  try {
    const starship = await Starship.findByIdAndDelete(req.params.id);

    if (!starship) {
      return res.status(404).json({
        success: false,
        message: "Starship not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Starship deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createStarship,
  getStarships,
  getStarship,
  updateStarship,
  deleteStarship,
};