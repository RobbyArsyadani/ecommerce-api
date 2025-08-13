const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const auth = require("../middlewares/auth");
const cc = require("../controllers/checkoutController");
const validate = require("../middlewares/validate");
const { createPaymentValidator } = require("../validators/checkoutValidator");

router.post(
  "/create-payment",
  auth,
  createPaymentValidator,
  validate,
  cc.createPayment
);

module.exports = router;

