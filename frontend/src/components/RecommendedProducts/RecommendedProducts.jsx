import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecommendedProducts.css";

const RecommendedProducts = ({ productId }) => {

  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    const loadRecommendations = async () => {

      const res = await fetch(
        `http://localhost:5000/api/recommend/${productId}`
      );

      const data = await res.json();

      setProducts(data);

    };

    loadRecommendations();

  }, [productId]);

  return (

    <div className="recommended-section">

      <h3>You may also like</h3>

      <div className="recommended-grid">

        {products.map(product => (

          <div
            key={product._id}
            className="recommended-card"
            onClick={()=>navigate(`/product/${product._id}`)}
          >

            <img
              src={product.images?.[0]}
              alt={product.name}
            />

            <h4>{product.name}</h4>

            <span className="price">
              ₹{product.price}
            </span>

          </div>

        ))}

      </div>

    </div>

  );

};

export default RecommendedProducts;