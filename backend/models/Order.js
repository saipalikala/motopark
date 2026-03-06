import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
{
  /* LINK ORDER TO USER */

  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  customerName:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true
  },

  phone:String,

  address:{
    type:String,
    required:true
  },

  items:[
    {
      productId:String,
      name:String,
      price:Number,
      quantity:Number,
      image:String
    }
  ],

  totalAmount:{
    type:Number,
    required:true
  },

  paymentMethod:{
    type:String,
    default:"cod"
  },

  paymentStatus:{
    type:String,
    enum:["pending","paid"],
    default:"pending"
  },

  orderStatus:{
    type:String,
    enum:["placed","processing","shipped","delivered","cancelled"],
    default:"placed"
  }

},
{timestamps:true}
);

const Order = mongoose.model("Order",orderSchema);

export default Order;