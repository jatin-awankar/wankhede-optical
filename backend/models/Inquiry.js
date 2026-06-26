const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema({
  productId: { type: String, required: true }, // wo-001
  productName: { type: String, required: true },
  selectedColor: { type: String, required: true },
  price: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Inquiry", inquirySchema);
