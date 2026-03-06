import nodemailer from "nodemailer";

export const sendOrderEmail = async (order) => {

  try {

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const items = order.items
      .map(
        (item) =>
          `${item.name} (Qty: ${item.quantity}) - ₹${item.price}`
      )
      .join("<br>");

    const mailOptions = {
      from: `"MotoPark" <${process.env.EMAIL_USER}>`,
      to: order.email,
      subject: `Your MotoPark Order ${order._id}`,
      html: `
      <h2>Order Confirmed 🎉</h2>

      <p>Hi ${order.customerName},</p>

      <p>Your order has been successfully placed.</p>

      <h3>Order Details</h3>

      ${items}

      <h3>Total: ₹${order.totalAmount}</h3>

      <p>Thank you for shopping with MotoPark.</p>
      `
    };

    await transporter.sendMail(mailOptions);

    console.log("Order email sent");

  } catch (error) {

    console.log("Email error:", error);

  }

};