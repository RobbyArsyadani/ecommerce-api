const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
const { Order } = require("../models");

exports.handle = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, endpointSecret);
  } catch (err) {
    console.error("Webhook signature mismatch", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "payment_intent.succeeded") {
    const pi = event.data.object;
    // update order
    await Order.update(
      { status: "paid" },
      { where: { stripePaymentIntentId: pi.id } }
    );
  } else if (event.type === "payment_intent.payment_failed") {
    const pi = event.data.object;
    await Order.update(
      { status: "failed" },
      { where: { stripePaymentIntentId: pi.id } }
    );
  }
  res.json({ received: true });
};

