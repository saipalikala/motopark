import PDFDocument from "pdfkit";
import fs from "fs";

const generateInvoice = (order)=>{

const doc = new PDFDocument();

doc.pipe(fs.createWriteStream(`invoice-${order._id}.pdf`));

doc.text("MotoPark Invoice");

doc.text(`Order ID: ${order._id}`);

doc.text(`Total: ₹${order.totalAmount}`);

doc.end();

};

export default generateInvoice;