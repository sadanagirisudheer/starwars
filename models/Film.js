const mongoose = require("mongoose");

const filmSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  director: String,
  producer: String,
  releaseDate: Date
}, { timestamps: true });

module.exports = mongoose.model("Film", filmSchema);
