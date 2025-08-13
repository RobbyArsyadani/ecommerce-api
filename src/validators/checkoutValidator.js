const { body } = require("express-validator");

exports.createPaymentValidator = [
  body("currency")
    .optional()
    .isString()
    .withMessage("Currency must be a string"),
];

