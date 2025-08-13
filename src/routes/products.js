const express = require("express");
const router = express.Router();
const pc = require("../controllers/productController");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

router.get("/", pc.list);
router.get("/:id", pc.get);
// admin-only
router.post("/", auth, role("admin"), pc.create);
router.put("/:id", auth, role("admin"), pc.update);
router.delete("/:id", auth, role("admin"), pc.delete);

module.exports = router;

