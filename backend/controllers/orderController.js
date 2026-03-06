import Order from "../models/Order.js";
// import { sendOrderEmail } from "../utils/sendOrderEmail.js";

/* ================= CREATE ORDER ================= */

export const createOrder = async (req, res) => {

  try {

    const order = await Order.create({
      ...req.body,
      userId: req.user?.id || null
    });

    /* SEND EMAIL */

    try {
      await sendOrderEmail(order);
    } catch (emailError) {
      console.log("Email failed:", emailError.message);
    }

    res.status(201).json(order);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* ================= GET ALL ORDERS (ADMIN) ================= */

export const getOrders = async (req, res) => {

  try {

    const orders = await Order
      .find()
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* ================= GET USER ORDERS ================= */

export const getUserOrders = async (req, res) => {

  try {

    const orders = await Order
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* ================= UPDATE ORDER STATUS ================= */

export const updateOrder = async (req, res) => {

  try {

    const { orderStatus } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {

      return res.status(404).json({
        message: "Order not found"
      });

    }

    order.orderStatus = orderStatus || order.orderStatus;

    await order.save();

    res.json(order);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* ================= DASHBOARD ANALYTICS ================= */

export const getDashboardStats = async (req, res) => {

  try {

    /* TOTAL ORDERS */

    const totalOrders = await Order.countDocuments();

    /* TOTAL REVENUE */

    const revenueData = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    const totalRevenue =
      revenueData[0]?.totalRevenue || 0;

    /* MONTHLY SALES */

    const monthlySales = await Order.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$totalAmount" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    /* RECENT ORDERS */

    const recentOrders = await Order
      .find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalOrders,
      totalRevenue,
      monthlySales,
      recentOrders
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};