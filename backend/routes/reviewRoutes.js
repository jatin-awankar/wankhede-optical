const express = require("express");
const router = express.Router();
const { getReviewsByProduct, createReview, getAllReviews, updateReviewStatus, deleteReview } = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");

// Public endpoints
router.get("/:productId", getReviewsByProduct);
router.post("/", createReview);

// Protected admin endpoints
router.get("/", authMiddleware, getAllReviews);
router.put("/:id", authMiddleware, updateReviewStatus);
router.delete("/:id", authMiddleware, deleteReview);

module.exports = router;
