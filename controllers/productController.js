const Product = require("../models/product");

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

// GET PRODUCTS + FILTER
exports.getProducts = async (req, res) => {
  const { name, category, minPrice, maxPrice } = req.query;

  let query = {};

  if (name) {
    query.name = new RegExp(name, "i");
  }

  if (category) {
    query.category = category;
  }

  if (minPrice && maxPrice) {
    query.price = { $gte: minPrice, $lte: maxPrice };
  }

  const products = await Product.find(query);

  res.json(products);
};

// UPDATE
exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(product);
};

// DELETE
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json("Product deleted");
};