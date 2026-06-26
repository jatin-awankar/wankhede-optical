const mongoose = require("mongoose");
const Review = require("../models/Review");
const Product = require("../models/Product");
const { reviews } = require("../data/seedData");

const isDBConnected = () => mongoose.connection.readyState === 1;

// @desc    Get reviews for a product
// @route   GET /api/reviews/:productId
// @access  Public
const getReviewsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    if (isDBConnected()) {
      const dbReviews = await Review.find({ productId }).sort({ createdAt: -1 });
      return res.status(200).json(dbReviews);
    } else {
      // Fallback
      const filteredReviews = reviews
        .filter(r => r.productId === productId)
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      return res.status(200).json(filteredReviews);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Submit a new review & update product average rating
// @route   POST /api/reviews
// @access  Public
const createReview = async (req, res) => {
  try {
    const { productId, author, rating, comment, photo, isVerified } = req.body;

    if (!productId || !author || !rating || !comment) {
      return res.status(400).json({ message: "Please enter all required fields: productId, author, rating, comment" });
    }

    const today = new Date().toISOString().split("T")[0];

    if (isDBConnected()) {
      // 1. Create the new review
      const newReview = await Review.create({
        productId,
        author,
        rating: Number(rating),
        comment,
        date: today,
        photo: photo || "",
        isVerified: !!isVerified
      });

      // 2. Recalculate average rating for the product
      const productReviews = await Review.find({ productId });
      const totalReviews = productReviews.length;
      const ratingSum = productReviews.reduce((sum, r) => sum + r.rating, 0);
      const averageRating = totalReviews > 0 ? Number((ratingSum / totalReviews).toFixed(1)) : 4.5;

      // 3. Update the Product model's rating attribute
      await Product.findOneAndUpdate({ id: productId }, { rating: averageRating });

      return res.status(201).json(newReview);
    } else {
      // Fallback Mock Submission
      const mockReview = {
        id: Date.now(),
        productId,
        author,
        rating: Number(rating),
        comment,
        date: today,
        photo: photo || "",
        isVerified: !!isVerified,
        createdAt: new Date().toISOString()
      };
      
      // Persist in-memory during mock offline mode
      reviews.unshift(mockReview);
      
      console.log("📝 Mock Review Logged and Persisted in-memory:", mockReview);
      return res.status(201).json({
        ...mockReview,
        message: "Review submitted successfully (Mock Offline Mode)"
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get all reviews for moderation listing
// @route   GET /api/reviews
// @access  Private (Admin only)
const getAllReviews = async (req, res) => {
  try {
    if (isDBConnected()) {
      const allReviews = await Review.find({}).sort({ createdAt: -1 });
      return res.status(200).json(allReviews);
    } else {
      // Mock mode
      return res.status(200).json(reviews);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Update review status (moderation check)
// @route   PUT /api/reviews/:id
// @access  Private (Admin only)
const updateReviewStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment, isVerified } = req.body;

    if (isDBConnected()) {
      const review = await Review.findById(id);
      if (!review) {
        return res.status(404).json({ message: "Review not found" });
      }

      if (rating !== undefined) review.rating = Number(rating);
      if (comment !== undefined) review.comment = comment;
      if (isVerified !== undefined) review.isVerified = !!isVerified;

      await review.save();

      // Recalculate average rating for the product
      const productReviews = await Review.find({ productId: review.productId });
      const totalReviews = productReviews.length;
      const ratingSum = productReviews.reduce((sum, r) => sum + r.rating, 0);
      const averageRating = totalReviews > 0 ? Number((ratingSum / totalReviews).toFixed(1)) : 4.5;
      await Product.findOneAndUpdate({ id: review.productId }, { rating: averageRating });

      return res.status(200).json(review);
    } else {
      // Mock mode update
      const index = reviews.findIndex(r => String(r.id) === String(id) || String(r._id) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Review not found (Mock Mode)" });
      }

      if (rating !== undefined) reviews[index].rating = Number(rating);
      if (comment !== undefined) reviews[index].comment = comment;
      if (isVerified !== undefined) reviews[index].isVerified = !!isVerified;

      console.log(`ℹ️ Mock Mode: Updated review for author "${reviews[index].author}"`);
      return res.status(200).json(reviews[index]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private (Admin only)
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDBConnected()) {
      const review = await Review.findById(id);
      if (!review) {
        return res.status(404).json({ message: "Review not found" });
      }

      const productId = review.productId;
      await Review.deleteOne({ _id: id });

      // Recalculate average rating for the product
      const productReviews = await Review.find({ productId });
      const totalReviews = productReviews.length;
      const ratingSum = productReviews.reduce((sum, r) => sum + r.rating, 0);
      const averageRating = totalReviews > 0 ? Number((ratingSum / totalReviews).toFixed(1)) : 4.5;
      await Product.findOneAndUpdate({ id: productId }, { rating: averageRating });

      return res.status(200).json({ message: "Review deleted successfully" });
    } else {
      // Mock mode delete
      const index = reviews.findIndex(r => String(r.id) === String(id) || String(r._id) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Review not found (Mock Mode)" });
      }

      const deleted = reviews.splice(index, 1);
      console.log(`ℹ️ Mock Mode: Deleted review from "${deleted[0].author}"`);
      return res.status(200).json({ message: "Review deleted successfully (Mock Mode)" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getReviewsByProduct,
  createReview,
  getAllReviews,
  updateReviewStatus,
  deleteReview
};
