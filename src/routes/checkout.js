const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const cc = require("../controllers/checkoutController");

router.post("/create-payment", auth, cc.createPayment);

module.exports = router;

