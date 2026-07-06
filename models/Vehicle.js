const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  model: String,
  manufacturer: String,
  crew: String
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);