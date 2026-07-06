const mongoose = require("mongoose");

const speciesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  classification: String,
  language: String,
  averageLifespan: String
}, { timestamps: true });

module.exports = mongoose.model("Species", speciesSchema);