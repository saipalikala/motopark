import crypto from "crypto";
import razorpay from "../utils/razorpay.js";

/* ================= CREATE RAZORPAY ORDER ================= */

export const createRazorpayOrder = async (req, res) => {

  try {

    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({
        message: "Amount is required"
      });
    }

    const options = {
      amount: amount * 100, // convert to paisa
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);

    res.json(order);

  } catch (error) {

    console.error("RAZORPAY ORDER ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }

};



/* ================= VERIFY PAYMENT ================= */

export const verifyPayment = async (req, res) => {

  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(sign)
      .digest("hex");

    if (expectedSignature === razorpay_signature) {

      return res.json({
        success: true,
        message: "Payment verified successfully"
      });

    } else {

      return res.status(400).json({
        success: false,
        message: "Payment verification failed"
      });

    }

  } catch (error) {

    console.error("PAYMENT VERIFY ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }

};