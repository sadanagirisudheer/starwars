const express = require("express");

const {
  createPerson,
  getPeople,
  getPerson,
  updatePerson,
  deletePerson,
} = require("../controllers/peopleController");

const protect = require("../middleware/auth");

const personValidation = require("../validators/peopleValidation");
const validate = require("../middleware/validate");

const router = express.Router();

// All routes require authentication
router.use(protect);

// CRUD Routes
router.post("/", personValidation, validate, createPerson);

router.get("/", getPeople);

router.get("/:id", getPerson);

router.put("/:id", updatePerson);

router.delete("/:id", deletePerson);

module.exports = router;