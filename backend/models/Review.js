const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  author: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  productId: { type: String, required: true }, // Maps to the string ID e.g. "wo-001"
  photo: { type: String, default: "" }, // Base64 image string
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Review", reviewSchema);
