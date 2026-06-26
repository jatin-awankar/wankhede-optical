require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");
const Review = require("../models/Review");
const BlogPost = require("../models/BlogPost");
const { products, blogPosts, reviews } = require("../data/seedData");

const seedData = async () => {
  try {
    // Connect to database
    await connectDB();

    if (mongoose.connection.readyState !== 1) {
      console.error("❌ Seeding Cancelled: Database is not connected. Please provide a valid MONGO_URI in backend/.env first!");
      process.exit(1);
    }

    console.log("🧹 Clearing existing collection data...");
    await Product.deleteMany({});
    await Review.deleteMany({});
    await BlogPost.deleteMany({});

    console.log("📦 Seeding Products...");
    await Product.insertMany(products);

    console.log("📦 Seeding Blog Articles...");
    await BlogPost.insertMany(blogPosts);

    console.log("📦 Seeding Reviews...");
    await Review.insertMany(reviews);

    console.log("✅ Seeding Completed Successfully!");
    process.exit(0);
  } catch (error) {
    console.error(`❌ Error during seeding: ${error.message}`);
    process.exit(1);
  }
};

seedData();
