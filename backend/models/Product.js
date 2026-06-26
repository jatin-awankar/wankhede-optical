const mongoose = require("mongoose");

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true },
  images: [{ type: String, required: true }]
});

const specsSchema = new mongoose.Schema({
  frameWidth: { type: String },
  bridgeWidth: { type: String },
  templeLength: { type: String },
  lensHeight: { type: String }
});

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // wo-001, wo-002, etc.
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true }, // WO-EYE-001, etc.
  category: { 
    type: String, 
    required: true,
    enum: ["eyeglasses", "sunglasses", "contact-lenses", "accessories"]
  },
  shape: { type: String, required: true },
  gender: { 
    type: String, 
    required: true,
    enum: ["men", "women", "unisex"]
  },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  rating: { type: Number, default: 4.5 },
  colors: [colorSchema],
  specs: specsSchema,
  description: { type: String, required: true },
  isFeatured: { type: Boolean, default: false },
  isNew: { type: Boolean, default: false }
}, { timestamps: true, suppressReservedKeysWarning: true });

module.exports = mongoose.model("Product", productSchema);
