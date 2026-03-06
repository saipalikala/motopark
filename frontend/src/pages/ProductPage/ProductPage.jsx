import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState, useMemo } from "react";

import ProductReviews from "@/components/ProductReviews";
import RecommendedProducts from "@/components/RecommendedProducts";

import "./ProductPage.css";

const ProductPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const { products } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const product = products.find(
    (p) => p.id === id || p._id === id
  );

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(null);

  if (!product)
    return <h2 style={{ padding: "40px" }}>Product not found</h2>;

  const images = product.images?.length
    ? product.images
    : [product.image];

  /* ================= RELATED PRODUCTS ================= */

  const related = useMemo(() => {
    return products
      .filter(
        (p) =>
          p.category === product.category &&
          (p.id !== product.id && p._id !== product._id)
      )
      .slice(0, 4);
  }, [products, product]);

  return (
    <section className="product-page">

      {/* ================= LEFT: IMAGE GALLERY ================= */}

      <div className="product-gallery">

        <div className="zoom-container">
          <img
            className="main-image"
            src={images[activeImage]}
            alt={product.name}
          />
        </div>

        <div className="thumbnail-row">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className={
                activeImage === index
                  ? "thumb active"
                  : "thumb"
              }
              onClick={() => setActiveImage(index)}
            />
          ))}
        </div>

      </div>

      {/* ================= RIGHT: PRODUCT INFO ================= */}

      <div className="product-info">

        <h1>{product.name}</h1>

        {/* RATING */}
        <div className="rating">
          ⭐⭐⭐⭐☆ <span>(124 reviews)</span>
        </div>

        {/* PRICE */}

        <div className="price-row">

          <span className="price">
            ₹{product.price}
          </span>

          {product.comparePrice > product.price && (
            <span className="old-price">
              ₹{product.comparePrice}
            </span>
          )}

        </div>

        {/* STOCK */}

        {product.stock > 0 ? (
          <p className="stock in">In Stock</p>
        ) : (
          <p className="stock out">Out of Stock</p>
        )}

        {/* SIZE */}

        <div className="sizes">

          <h4>Select Size</h4>

          <div className="size-options">

            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                className={size === s ? "active" : ""}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}

          </div>

        </div>

        {/* DESCRIPTION */}

        <p className="description">
          {product.description ||
            "Premium riding gear built for comfort, safety and long distance rides."}
        </p>

        {/* ACTIONS */}

        <div className="actions">

          <button
            className="add-cart"
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <button
            className="buy-now"
            disabled={product.stock === 0}
            onClick={() =>
              navigate("/buy-now", { state: product })
            }
          >
            Buy Now
          </button>

          <button
            className="wishlist"
            onClick={() => {
              if (isWishlisted(product.id || product._id)) {
                removeFromWishlist(product.id || product._id);
              } else {
                addToWishlist(product);
              }
            }}
          >
            {isWishlisted(product.id || product._id)
              ? "Remove Wishlist"
              : "Add Wishlist"}
          </button>

        </div>

      </div>

      {/* ================= RELATED PRODUCTS ================= */}

      <div className="related-section">

        <h2>Related Products</h2>

        <div className="related-grid">

          {related.map((p) => (

            <div
              key={p.id || p._id}
              className="related-card"
              onClick={() =>
                navigate(`/product/${p.id || p._id}`)
              }
            >

              <img
                src={p.images?.[0] || p.image}
                alt=""
              />

              <h4>{p.name}</h4>

              <span>₹{p.price}</span>

            </div>

          ))}

        </div>

      </div>

      {/* ================= REVIEWS (REAL COMPONENT) ================= */}

      <ProductReviews productId={product.id || product._id} />

      {/* ================= RECOMMENDED PRODUCTS ================= */}

      <RecommendedProducts productId={product.id || product._id} />

      {/* ================= STICKY BUY BAR ================= */}

      <div className="sticky-buy">

        <span>{product.name}</span>

        <strong>₹{product.price}</strong>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

      </div>

    </section>
  );
};

export default ProductPage;