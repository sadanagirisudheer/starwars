const express = require("express");
const {
  createFilm,
  getFilms,
  getFilm,
  updateFilm,
  deleteFilm,
} = require("../controllers/filmsController");

const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createFilm);
router.get("/", getFilms);
router.get("/:id", getFilm);
router.put("/:id", updateFilm);
router.delete("/:id", deleteFilm);

module.exports = router;