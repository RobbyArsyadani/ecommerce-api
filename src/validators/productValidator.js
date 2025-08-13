const { body } = require("express-validator");

exports.createProductValidator = [
  body("title").notEmpty().withMessage("Title is required"),
  body("price").isFloat({ gt: 0 }).withMessage("Price must be greater than 0"),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be 0 or more"),
];

exports.updateProductValidator = [
  body("title").optional().notEmpty().withMessage("Title cannot be empty"),
  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Price must be greater than 0"),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be 0 or more"),
];

