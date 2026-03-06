import express from "express";
import {
  getRecommendations,
  getTrendingProducts,
  getRelatedProducts
} from "../controllers/recommendController.js";

const router = express.Router();

/* RECOMMENDED PRODUCTS */

router.get("/:productId", getRecommendations);

/* TRENDING PRODUCTS */

router.get("/trending/all", getTrendingProducts);

/* RELATED PRODUCTS BY CATEGORY */

router.get("/category/:category", getRelatedProducts);

export default router;