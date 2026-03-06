import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { createOrderAPI } from "@/api/orders";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {

  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading,setLoading] = useState(false);

  const [form,setForm] = useState({
    email:"",
    phone:"",
    name:"",
    address:"",
    city:"",
    state:"",
    zip:"",
  });

  const [coupon,setCoupon] = useState("");
  const [discount,setDiscount] = useState(0);
  const [paymentMethod,setPaymentMethod] = useState("card");

  const subtotal = cart.reduce(
    (sum,item)=>sum + item.price * item.quantity,
    0
  );

  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;

  const total = subtotal + tax + shipping - discount;

  /* EMPTY CART */

  if(cart.length === 0){
    return(
      <div className="checkout-empty">

        <h2>Your cart is empty</h2>

        <button onClick={()=>navigate("/")}>
          Continue Shopping
        </button>

      </div>
    );
  }

  /* APPLY COUPON */

  const handleApplyCoupon = ()=>{

    if(coupon === "MOTO10"){
      setDiscount(Math.round(subtotal * 0.1));
    }
    else{
      alert("Invalid coupon");
    }

  };

  /* PLACE ORDER */

const handlePlaceOrder = async()=>{

  if(!form.email || !form.name || !form.address){
    alert("Please fill required fields");
    return;
  }

  try{

    setLoading(true);

    const token = localStorage.getItem("userToken");

    const orderData = {
      customerName: form.name,
      email: form.email,
      phone: form.phone,
      address: `${form.address}, ${form.city}, ${form.state}, ${form.zip}`,

      items: cart.map(item => ({
        productId: item._id || item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image || item.images?.[0]
      })),

      totalAmount: total,
      paymentMethod,
      paymentStatus: paymentMethod === "cod" ? "pending" : "paid"
    };

    const res = await fetch(
      "http://localhost:5000/api/orders",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:`Bearer ${token}`
        },
        body:JSON.stringify(orderData)
      }
    );

    const data = await res.json();

    if(!res.ok){
      throw new Error(data.message);
    }

    clearCart();

    navigate("/order-success",{state:data});

  }
  catch(err){

    console.error(err);
    alert("Order failed");

  }
  finally{

    setLoading(false);

  }

};

  return(

    <section className="checkout-page">

      {/* LEFT SIDE */}

      <div className="checkout-left">

        <h2>Contact</h2>

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e)=>
            setForm({...form,email:e.target.value})
          }
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e)=>
            setForm({...form,phone:e.target.value})
          }
        />

        <h2>Shipping</h2>

        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e)=>
            setForm({...form,name:e.target.value})
          }
        />

        <input
          placeholder="Address"
          value={form.address}
          onChange={(e)=>
            setForm({...form,address:e.target.value})
          }
        />

        <div className="row">

          <input
            placeholder="City"
            value={form.city}
            onChange={(e)=>
              setForm({...form,city:e.target.value})
            }
          />

          <input
            placeholder="State"
            value={form.state}
            onChange={(e)=>
              setForm({...form,state:e.target.value})
            }
          />

        </div>

        <input
          placeholder="Postal Code"
          value={form.zip}
          onChange={(e)=>
            setForm({...form,zip:e.target.value})
          }
        />

        <h2>Payment</h2>

        <div className="payment-options">

          <label>
            <input
              type="radio"
              checked={paymentMethod === "card"}
              onChange={()=>setPaymentMethod("card")}
            />
            Card
          </label>

          <label>
            <input
              type="radio"
              checked={paymentMethod === "upi"}
              onChange={()=>setPaymentMethod("upi")}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              checked={paymentMethod === "cod"}
              onChange={()=>setPaymentMethod("cod")}
            />
            Cash on Delivery
          </label>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="checkout-right">

        <h2>Order Summary</h2>

        {cart.map(item=>(
          <div key={item.id} className="order-item">

            <img src={item.image} alt={item.name}/>

            <div>
              <p>{item.name}</p>
              <span>Qty: {item.quantity}</span>
            </div>

            <strong>₹{item.price * item.quantity}</strong>

          </div>
        ))}

        {/* COUPON */}

        <div className="coupon">

          <input
            placeholder="Coupon Code"
            value={coupon}
            onChange={(e)=>setCoupon(e.target.value)}
          />

          <button onClick={handleApplyCoupon}>
            Apply
          </button>

        </div>

        {/* SUMMARY */}

        <div className="summary">

          <div>
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div>
            <span>Tax</span>
            <span>₹{tax}</span>
          </div>

          <div>
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
          </div>

          {discount > 0 && (
            <div className="discount">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}

          <div className="total">
            <strong>Total</strong>
            <strong>₹{total}</strong>
          </div>

        </div>

        {/* ORDER BUTTON */}

        <button
          className="place-order-btn"
          onClick={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? "Processing..." : "Place Order"}
        </button>

      </div>

    </section>

  );

};

export default Checkout;