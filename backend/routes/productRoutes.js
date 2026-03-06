import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

/* GET ALL PRODUCTS */

router.get("/", async(req,res)=>{

  const products = await Product.find();

  res.json(products);

});

/* GET SINGLE PRODUCT */

router.get("/:id", async(req,res)=>{

  const product = await Product.findById(req.params.id);

  res.json(product);

});

export default router;