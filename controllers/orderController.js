const Order = require("../models/order");

exports.createOrder = async (req, res) => {
  const order = await Order.create({
    user: req.user.id,
    products: req.body.products,
    total: req.body.total
  });

  res.json(order);
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find().populate("user");
  res.json(orders);
};