require("dotenv").config();
const express = require("express");
const app = express();
const { sequelize } = require("./models");
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const checkoutRoutes = require("./routes/checkout");
const webhookController = require("./controllers/webhookController");
const bodyParser = require("body-parser");
const cors = require("cors");

// body parser for normal routes
app.use(cors());
app.use(
  express.json({
    verify: (req, res, buf) => {
      // store raw body for stripe webhook signature verification
      req.rawBody = buf.toString();
    },
  })
);

// routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);

// stripe webhook (raw body required)
app.post("/webhook", (req, res) => webhookController.handle(req, res));

// error handler (simple)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

// start
const PORT = process.env.PORT || 3000;
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true }); // di dev: alter true, di prod pakai migration
    app.listen(PORT, () => console.log("Server running on", PORT));
  } catch (err) {
    console.error("DB connection error", err);
  }
})();

