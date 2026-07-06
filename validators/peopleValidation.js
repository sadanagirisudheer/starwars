const { body } = require("express-validator");

const personValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),

  body("gender")
    .optional()
    .isIn(["male", "female", "n/a", "unknown"])
    .withMessage("Invalid gender"),

  body("birthYear")
    .optional()
    .isString()
    .withMessage("Birth year must be a string"),

  body("height")
    .optional()
    .isNumeric()
    .withMessage("Height must be a number"),

  body("mass")
    .optional()
    .isNumeric()
    .withMessage("Mass must be a number"),

  body("homeworld")
    .optional()
    .isString()
    .withMessage("Homeworld must be a string"),
];

module.exports = personValidation;