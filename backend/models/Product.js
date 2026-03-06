import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

  name: String,

  description: String,

  price: Number,

  category: String,

  brand: String,

  stock: Number,

  images: [String],

  rating: {
    type: Number,
    default: 0
  },

  reviewCount: {
    type: Number,
    default: 0
  },

  sold: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

export default mongoose.model("Product", productSchema);