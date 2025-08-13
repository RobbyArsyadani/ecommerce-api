const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
sequelize;
DataTypes;

const Product = sequelize.define(
  "Product",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.FLOAT, allowNull: false },
    stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  {
    tableName: "products",
    timestamps: true,
  }
);

module.exports = Product;
