const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Order = sequelize.define(
  "Order",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER },
    total: { type: DataTypes.FLOAT },
    stripePaymentIntentId: { type: DataTypes.STRING },
    status: {
      type: DataTypes.ENUM("pending", "paid", "failed"),
      defaultValue: "pending",
    },
  },
  { tableName: "orders", timestamps: true }
);

module.exports = Order;

