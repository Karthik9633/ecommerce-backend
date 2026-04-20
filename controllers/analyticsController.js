const Product = require("../models/product");

exports.recommendProducts = async (req, res) => {
  const products = await Product.find().limit(5);
  res.json(products);
};