const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const pc = require("../controllers/productController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");
const validate = require("../middlewares/validate");
const {
  createProductValidator,
  updateProductValidator,
} = require("../validators/productValidator");

router.get("/", pc.list);
router.get("/:id", pc.get);

router.post(
  "/",
  auth,
  role("admin"),
  createProductValidator,
  validate,
  pc.create
);

router.put("/:id", auth, updateProductValidator, validate, pc.update);

router.delete("/:id", auth, role("admin"), pc.delete);

module.exports = router;

