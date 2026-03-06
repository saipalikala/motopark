import Review from "../models/Review.js";
import Product from "../models/Product.js";

/* ================= ADD REVIEW ================= */

export const addReview = async (req, res) => {

  try {

    const { productId, rating, comment } = req.body;

    if (!productId || !rating) {
      return res.status(400).json({
        message: "Product ID and rating are required"
      });
    }

    /* CHECK IF USER ALREADY REVIEWED */

    const existingReview = await Review.findOne({
      productId,
      userId: req.user.id
    });

    if (existingReview) {
      return res.status(400).json({
        message: "You already reviewed this product"
      });
    }

    const review = await Review.create({
      productId,
      userId: req.user.id,
      name: req.user.name,
      rating,
      comment
    });

    /* UPDATE PRODUCT AVERAGE RATING */

    const reviews = await Review.find({ productId });

    const avgRating =
      reviews.reduce((acc, r) => acc + r.rating, 0) /
      reviews.length;

    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      reviewCount: reviews.length
    });

    res.status(201).json(review);

  } catch (error) {

    console.error("ADD REVIEW ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }

};



/* ================= GET PRODUCT REVIEWS ================= */

export const getReviews = async (req, res) => {

  try {

    const reviews = await Review
      .find({ productId: req.params.productId })
      .sort({ createdAt: -1 });

    res.json(reviews);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};



/* ================= UPDATE REVIEW ================= */

export const updateReview = async (req, res) => {

  try {

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    /* ONLY OWNER CAN EDIT */

    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    review.rating = req.body.rating || review.rating;
    review.comment = req.body.comment || review.comment;

    await review.save();

    res.json(review);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};



/* ================= DELETE REVIEW ================= */

export const deleteReview = async (req, res) => {

  try {

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    await review.deleteOne();

    res.json({
      message: "Review deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};