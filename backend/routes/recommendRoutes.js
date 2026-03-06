import express from "express";
import {
getRecommendations
} from "../controllers/recommendController.js";

const router = express.Router();

router.get("/:productId",getRecommendations);

export default router;