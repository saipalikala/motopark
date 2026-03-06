import express from "express";

import {
  createOrder,
  getOrders,
  getUserOrders,
  updateOrder,
  getDashboardStats
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* CREATE ORDER */
router.post("/", authMiddleware, createOrder);

/* ADMIN GET ALL ORDERS */
router.get("/", authMiddleware, getOrders);

/* USER ORDERS */
router.get("/my-orders", authMiddleware, getUserOrders);

/* UPDATE ORDER */
router.put("/:id", authMiddleware, updateOrder);

/* DASHBOARD */
router.get("/dashboard/stats", authMiddleware, getDashboardStats);

export default router;