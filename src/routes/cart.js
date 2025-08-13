const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const cc = require("../controllers/cartController");

router.use(auth);
router.get("/", cc.view);
router.post("/add", cc.add);
router.post("/remove", cc.remove);

module.exports = router;

