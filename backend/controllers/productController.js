import Product from "../models/Product.js";

/* GET ALL PRODUCTS */

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* CREATE PRODUCT */

export const createProduct = async (req, res) => {
  try {
    const imageUrl = req.file?.path;

    const product = new Product({
      ...req.body,
      images: imageUrl ? [imageUrl] : [],
    });

    const savedProduct = await product.save();

    res.json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* UPDATE PRODUCT */

export const updateProduct = async (req, res) => {
  try {
    const imageUrl = req.file?.path;

    const updatedData = {
      ...req.body,
    };

    if (imageUrl) {
      updatedData.images = [imageUrl];
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* DELETE PRODUCT */

export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};