import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "@/context/ProductContext";

const BuyNow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();

  const product = products.find((p) => p.id === id);

  if (!product) {
    navigate("/");
    return null;
  }

  if (product.stock <= 0) {
    return (
      <section style={{ padding: "80px" }}>
        <h2>{product.name}</h2>
        <p>Out of Stock</p>
        <button onClick={() => navigate("/")}>
          Back to Shop
        </button>
      </section>
    );
  }

  return (
    <section style={{ padding: "80px" }}>
      <h1>{product.name}</h1>

      <img
        src={product.images?.[0]}
        alt={product.name}
        width="280"
      />

      <h2>₹{product.price}</h2>
      <p>Available Stock: {product.stock}</p>

      <button
        onClick={() => alert("Payment flow")}
        style={{ padding: "12px 24px" }}
      >
        Proceed to Payment
      </button>
    </section>
  );
};

export default BuyNow;