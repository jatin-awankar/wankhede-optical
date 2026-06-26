const express = require("express");
const router = express.Router();
const { getBlogPosts, getBlogPostBySlug, createBlogPost, updateBlogPost, deleteBlogPost } = require("../controllers/blogController");
const authMiddleware = require("../middleware/authMiddleware");

// Public endpoints
router.get("/", getBlogPosts);
router.get("/:slug", getBlogPostBySlug);

// Protected admin endpoints
router.post("/", authMiddleware, createBlogPost);
router.put("/:id", authMiddleware, updateBlogPost);
router.delete("/:id", authMiddleware, deleteBlogPost);

module.exports = router;
