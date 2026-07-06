const mongoose = require("mongoose");

const personSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    gender: {
      type: String,
      enum: ["male", "female", "n/a", "unknown"],
      default: "unknown",
    },

    birthYear: {
      type: String,
      default: "unknown",
    },

    height: {
      type: Number,
      default: 0,
    },

    mass: {
      type: Number,
      default: 0,
    },

    homeworld: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Person", personSchema);