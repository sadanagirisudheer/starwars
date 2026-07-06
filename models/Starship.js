const mongoose = require("mongoose");

const starshipSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  model: String,
  manufacturer: String,
  crew: String
}, { timestamps: true });

module.exports = mongoose.model("Starship", starshipSchema);