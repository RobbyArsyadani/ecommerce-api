const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { Cart, CartItem, Product, Order } = require("../models");

exports.createPayment = async (req, res) => {
  const cart = await Cart.findOne({
    where: { userId: req.user.id },
    include: { model: CartItem, include: Product },
  });
  if (!cart) {
    return res.status(400).json({ message: "Cart not found" });
  }

  let total = 0;

  cart.cartItems.foreach((ci) => {
    total += ci.quantity * ci.Product.Price;
  });

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(total * 100),
    currency: "usd",
    metadata: { userId: req.user.id.toString() },
  });

  const order = await Order.create({
    userId: req.user.id,
    total,
    stripePaymentIntentId: paymentIntent.id,
    status: "pending",
  });

  res.json({ clientSecret: paymentIntent.client_secret, orderId: order.id });
};

