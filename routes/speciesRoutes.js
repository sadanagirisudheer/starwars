const express = require("express");
const {
  createSpecies,
  getAllSpecies,
  getSpecies,
  updateSpecies,
  deleteSpecies,
} = require("../controllers/speciesController");

const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createSpecies);
router.get("/", getAllSpecies);
router.get("/:id", getSpecies);
router.put("/:id", updateSpecies);
router.delete("/:id", deleteSpecies);

module.exports = router;