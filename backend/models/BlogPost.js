const mongoose = require("mongoose");

const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true }, // e.g. "Eye Care", "Style Guide"
  readTime: { type: String, required: true }, // e.g. "5 min read"
  date: { type: String, required: true }, // e.g. "June 24, 2026"
  image: { type: String, required: true } // e.g. "/images/blog/blog1.jpg"
}, { timestamps: true });

module.exports = mongoose.model("BlogPost", blogPostSchema);
