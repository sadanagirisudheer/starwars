const express = require("express");
const {
  createStarship,
  getStarships,
  getStarship,
  updateStarship,
  deleteStarship,
} = require("../controllers/starshipsController");

const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createStarship);
router.get("/", getStarships);
router.get("/:id", getStarship);
router.put("/:id", updateStarship);
router.delete("/:id", deleteStarship);

module.exports = router;