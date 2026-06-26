const mongoose = require("mongoose");
const BlogPost = require("../models/BlogPost");
const { blogPosts } = require("../data/seedData");

const isDBConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all blog posts
// @route   GET /api/blog
// @access  Public
const getBlogPosts = async (req, res) => {
  try {
    if (isDBConnected()) {
      const dbPosts = await BlogPost.find({}).sort({ createdAt: -1 });
      return res.status(200).json(dbPosts);
    } else {
      return res.status(200).json(blogPosts);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get single blog post by slug
// @route   GET /api/blog/:slug
// @access  Public
const getBlogPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (isDBConnected()) {
      const post = await BlogPost.findOne({ slug });
      if (!post) {
        return res.status(404).json({ message: "Article not found" });
      }
      return res.status(200).json(post);
    } else {
      const post = blogPosts.find(p => p.slug === slug);
      if (!post) {
        return res.status(404).json({ message: "Article not found (Mock Mode)" });
      }
      return res.status(200).json(post);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Create new blog post
// @route   POST /api/blog
// @access  Private (Admin only)
const createBlogPost = async (req, res) => {
  try {
    const { title, slug, summary, content, category, readTime, image } = req.body;

    if (!title || !slug || !content) {
      return res.status(400).json({ message: "Title, slug, and content are required" });
    }

    const newPostData = {
      title,
      slug: slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      summary: summary || content.slice(0, 150) + "...",
      content,
      category: category || "General",
      readTime: readTime || "5 min read",
      image: image || "/images/blog/blog-placeholder.jpg",
      date: new Date().toISOString()
    };

    if (isDBConnected()) {
      const existingPost = await BlogPost.findOne({ slug: newPostData.slug });
      if (existingPost) {
        return res.status(400).json({ message: "An article with this slug already exists" });
      }

      const newPost = new BlogPost(newPostData);
      await newPost.save();
      return res.status(201).json(newPost);
    } else {
      // Mock mode
      const existingPost = blogPosts.find(p => p.slug === newPostData.slug);
      if (existingPost) {
        return res.status(400).json({ message: "An article with this slug already exists (Mock Mode)" });
      }

      newPostData.id = "mock-blog-" + Date.now();
      blogPosts.unshift(newPostData);
      console.log(`ℹ️ Mock Mode: Created blog post "${newPostData.title}"`);
      return res.status(201).json(newPostData);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Update blog post
// @route   PUT /api/blog/:id
// @access  Private (Admin only)
const updateBlogPost = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (isDBConnected()) {
      let post = await BlogPost.findById(id);
      if (!post && mongoose.Types.ObjectId.isValid(id)) {
        post = await BlogPost.findOne({ slug: id });
      }

      if (!post) {
        return res.status(404).json({ message: "Article not found" });
      }

      Object.assign(post, updateData);
      if (updateData.slug) {
        post.slug = updateData.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      }
      await post.save();
      return res.status(200).json(post);
    } else {
      // Mock mode update
      const index = blogPosts.findIndex(p => String(p.id) === String(id) || String(p._id) === String(id) || String(p.slug) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Article not found (Mock Mode)" });
      }

      blogPosts[index] = { ...blogPosts[index], ...updateData };
      if (updateData.slug) {
        blogPosts[index].slug = updateData.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      }
      console.log(`ℹ️ Mock Mode: Updated blog post "${blogPosts[index].title}"`);
      return res.status(200).json(blogPosts[index]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete blog post
// @route   DELETE /api/blog/:id
// @access  Private (Admin only)
const deleteBlogPost = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDBConnected()) {
      let post = await BlogPost.findById(id);
      if (!post) {
        post = await BlogPost.findOne({ slug: id });
      }

      if (!post) {
        return res.status(404).json({ message: "Article not found" });
      }

      await BlogPost.deleteOne({ _id: post._id });
      return res.status(200).json({ message: "Article deleted successfully" });
    } else {
      // Mock mode delete
      const index = blogPosts.findIndex(p => String(p.id) === String(id) || String(p._id) === String(id) || String(p.slug) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Article not found (Mock Mode)" });
      }

      const deleted = blogPosts.splice(index, 1);
      console.log(`ℹ️ Mock Mode: Deleted blog post "${deleted[0].title}"`);
      return res.status(200).json({ message: "Article deleted successfully (Mock Mode)" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBlogPosts,
  getBlogPostBySlug,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost
};
