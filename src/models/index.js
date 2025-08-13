const sequelize = require("../config/db");
const User = require("./user");
const Product = require("./product");
const Cart = require("./cart");
const CartItem = require("./cartItem");
const Order = require("./order");

// relasi
User.hasOne(Cart, { foreignKey: "userId" });
Cart.belongsTo(User, { foreignKey: "userId" });

Cart.hasMany(CartItem, { foreignKey: "cartId" });
CartItem.belongsTo(Cart, { foreignKey: "cartId" });

Product.hasMany(CartItem, { foreignKey: "productId" });
CartItem.belongsTo(Product, { foreignKey: "productId" });

User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });

module.exports = { sequelize, User, Product, Cart, CartItem, Order };

