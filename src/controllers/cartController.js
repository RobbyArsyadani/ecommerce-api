const { Cart, CartItem, Product } = require("../models");

exports.view = async (req, res) => {
  const cart = await Cart.findOne({
    where: { userId: req.user.id },
    include: { model: CartItem, include: Product },
  });
  res.json(cart);
};

exports.add = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const cart = await Cart.findOne({ where: { userId: req.user.id } });
  if (!cart) return res.status(400).json({ message: "Cart not found" });

  const product = await Product.findByPk(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });
  // simple stock check
  if (product.stock < quantity)
    return res.status(400).json({ message: "Not enough stock" });

  // find existing item
  let item = await CartItem.findOne({ where: { cartId: cart.id, productId } });
  if (item) {
    item.quantity += quantity;
    await item.save();
  } else {
    item = await CartItem.create({ cartId: cart.id, productId, quantity });
  }
  res.json(item);
};

exports.remove = async (req, res) => {
  const { productId } = req.body;
  const cart = await Cart.findOne({ where: { userId: req.user.id } });
  if (!cart) return res.status(400).json({ message: "Cart not found" });
  const item = await CartItem.findOne({
    where: { cartId: cart.id, productId },
  });
  if (!item) return res.status(404).json({ message: "Item not in cart" });
  await item.destroy();
  res.json({ message: "Removed" });
};

