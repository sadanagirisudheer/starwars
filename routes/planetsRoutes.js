const express = require("express");
const {
  createPlanet,
  getPlanets,
  getPlanet,
  updatePlanet,
  deletePlanet,
} = require("../controllers/planetsController");

const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createPlanet);
router.get("/", getPlanets);
router.get("/:id", getPlanet);
router.put("/:id", updatePlanet);
router.delete("/:id", deletePlanet);

module.exports = router;