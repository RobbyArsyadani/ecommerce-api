const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const auth = require("../middlewares/auth");
const cc = require("../controllers/cartController");
const validate = require("../middlewares/validate");
const {
  addToCartValidator,
  removeFromCartValidator,
} = require("../validators/cartValidator");

router.use(auth);

router.get("/", cc.view);

router.post("/add", addToCartValidator, validate, cc.add);

router.post("/remove", removeFromCartValidator, validate, cc.remove);

module.exports = router;

