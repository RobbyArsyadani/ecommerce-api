const { body } = require("express-validator");

exports.addToCartValidator = [
  body("productId")
    .isInt({ min: 1 })
    .withMessage("Product ID must be an integer greater than 0"),
  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
];

exports.removeFromCartValidator = [
  body("productId")
    .isInt({ min: 1 })
    .withMessage("Product ID must be an integer greater than 0"),
];

