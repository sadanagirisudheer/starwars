const Species = require("../models/Species");

// CREATE
const createSpecies = async (req, res) => {
  try {
    const species = await Species.create(req.body);
    res.status(201).json({ success: true, data: species });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET ALL
const getAllSpecies = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    const skip = (page - 1) * limit;

    const species = await Species.find(query)
      .skip(skip)
      .limit(Number(limit));

    const total = await Species.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: species,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ONE
const getSpecies = async (req, res) => {
  try {
    const species = await Species.findById(req.params.id);

    if (!species) {
      return res.status(404).json({
        success: false,
        message: "Species not found",
      });
    }

    res.status(200).json({ success: true, data: species });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE
const updateSpecies = async (req, res) => {
  try {
    const species = await Species.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!species) {
      return res.status(404).json({
        success: false,
        message: "Species not found",
      });
    }

    res.status(200).json({ success: true, data: species });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE
const deleteSpecies = async (req, res) => {
  try {
    const species = await Species.findByIdAndDelete(req.params.id);

    if (!species) {
      return res.status(404).json({
        success: false,
        message: "Species not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Species deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createSpecies,
  getAllSpecies,
  getSpecies,
  updateSpecies,
  deleteSpecies,
};