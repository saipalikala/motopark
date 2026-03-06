import { useEffect, useState } from "react";
import "./ProductReviews.css";

const ProductReviews = ({ productId }) => {

  const [reviews, setReviews] = useState([]);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const token = localStorage.getItem("userToken");

  useEffect(() => {

    const loadReviews = async () => {

      const res = await fetch(
        `http://localhost:5000/api/reviews/${productId}`
      );

      const data = await res.json();

      setReviews(data);

    };

    loadReviews();

  }, [productId]);

  const submitReview = async () => {

    if (!token) {
      alert("Login to review");
      return;
    }

    await fetch(
      "http://localhost:5000/api/reviews",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },

        body: JSON.stringify({
          productId,
          rating,
          comment
        })
      }
    );

    setComment("");

    window.location.reload();

  };

  return (

    <div className="reviews-section">

      <h3>Customer Reviews</h3>

      {/* Add Review */}

      <div className="review-form">

        <select
          value={rating}
          onChange={(e)=>setRating(e.target.value)}
        >
          {[5,4,3,2,1].map(r => (
            <option key={r} value={r}>
              {r} Stars
            </option>
          ))}
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e)=>setComment(e.target.value)}
        />

        <button onClick={submitReview}>
          Submit Review
        </button>

      </div>

      {/* Review List */}

      {reviews.map(review => (

        <div key={review._id} className="review-card">

          <div className="review-header">

            <strong>{review.name}</strong>

            <span>{"⭐".repeat(review.rating)}</span>

          </div>

          <p>{review.comment}</p>

        </div>

      ))}

    </div>

  );

};

export default ProductReviews;