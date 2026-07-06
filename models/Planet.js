const mongoose = require("mongoose");

const planetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  climate: String,
  terrain: String,
  population: String
}, { timestamps: true });

module.exports = mongoose.model("Planet", planetSchema);