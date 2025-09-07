const productModel = require("../Models/prodectMoldel");

// Create Product
const createProduct = async (req, res) => {
  try {
    const { name, price, desc, quantity, status } = req.body;
    const newProduct = new productModel({
      name: name,

      price: price,
      desc: desc,
      quantity: quantity,
      
      prImage: req.file.filename
    });
    await newProduct.save();
    res.json(newProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getProductById = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Product
const updateProduct = async (req, res) => {
  try {
    const updated = await productModel.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        price: req.body.price,
        desc: req.body.desc,
        quantity: req.body.quantity,
        status: req.body.status,
        prImage: req.file ? req.file.filename : undefined,
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Product
const deleteProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createProduct, getProductById, getProducts, updateProduct, deleteProduct };
