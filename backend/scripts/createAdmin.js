require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const createAdmin = async () => {
  try {
    // Connect to database
    await connectDB();

    if (mongoose.connection.readyState !== 1) {
      console.error("❌ Action Cancelled: Database is offline. Please provide a valid MONGO_URI in backend/.env!");
      process.exit(1);
    }

    const email = "admin@wankhedeoptical.com";
    const password = "admin_password_123";
    const name = "Wankhede Admin";

    console.log(`🔍 Checking if admin with email ${email} already exists...`);
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log("ℹ️ Admin already exists! Updating password just in case...");
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      existingAdmin.password = hashedPassword;
      existingAdmin.name = name;
      await existingAdmin.save();
      console.log("✅ Admin password updated successfully!");
    } else {
      console.log("📦 Hashing password...");
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      console.log("📦 Creating Admin record...");
      const admin = new Admin({
        name,
        email,
        password: hashedPassword
      });

      await admin.save();
      console.log("✅ Admin User Created Successfully!");
    }

    console.log("\n-------------------------------------------");
    console.log("🔑 LOGIN CREDENTIALS:");
    console.log(`📧 Email: ${email}`);
    console.log(`🔑 Password: ${password}`);
    console.log("-------------------------------------------\n");

    process.exit(0);
  } catch (error) {
    console.error(`❌ Error creating admin user: ${error.message}`);
    process.exit(1);
  }
};

createAdmin();
