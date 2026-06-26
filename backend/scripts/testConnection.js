require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const Product = require("../models/Product");
const Appointment = require("../models/Appointment");
const Review = require("../models/Review");
const Inquiry = require("../models/Inquiry");
const ContactMessage = require("../models/ContactMessage");

const test = async () => {
  console.log("🔌 Initializing connection check using backend/.env URI...");
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error("❌ Error: MONGO_URI is not defined in backend/.env!");
    process.exit(1);
  }

  // Parse URI to mask the password for safe logging
  const maskedUri = mongoUri.replace(/\/\/([^:]+):([^@]+)@/, "//xxxx:xxxx@");
  console.log(`🔗 Target Connection URI: ${maskedUri}`);

  // Create a timeout promise to handle Atlas whitelist/firewall blocks gracefully
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Database connection timed out (30s limit exceeded)")), 30000)
  );

  try {
    const connectPromise = connectDB();
    await Promise.race([connectPromise, timeout]);

    if (mongoose.connection.readyState !== 1) {
      throw new Error("Mongoose connection readyState is not 1 (connected)");
    }

    console.log("\n✅ Success! MongoDB Atlas is connected and online!");
    console.log("📊 Auditing collection statistics...");

    const adminCount = await Admin.countDocuments({});
    const productCount = await Product.countDocuments({});
    const appointmentCount = await Appointment.countDocuments({});
    const reviewCount = await Review.countDocuments({});
    const inquiryCount = await Inquiry.countDocuments({});
    const contactCount = await ContactMessage.countDocuments({});

    console.log(`- Administrators: ${adminCount}`);
    console.log(`- Optical Products: ${productCount}`);
    console.log(`- Booked Appointments: ${appointmentCount}`);
    console.log(`- Moderated Reviews: ${reviewCount}`);
    console.log(`- WhatsApp Inquiries: ${inquiryCount}`);
    console.log(`- Contact Queries: ${contactCount}`);

    if (adminCount === 0) {
      console.log("\n⚠️ Warning: No admin user found in your database. Please run: node scripts/createAdmin.js to create the default login account.");
    }
    if (productCount === 0) {
      console.log("⚠️ Warning: Your database has 0 products. Please run: node scripts/seed.js to import default catalog data.");
    }

    console.log("\n✨ Database check completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("\n❌ Database Connection Failed!");
    console.error(`Error Details: ${error.message}`);

    console.log("\n💡 troubleshooting advice:");
    console.log("1. Double check that your current IP address is whitelisted in your MongoDB Atlas console (https://cloud.mongodb.com). You can add 0.0.0.0/0 to allow connections from anywhere temporarily for testing.");
    console.log("2. Verify that your local network/firewall does not block outgoing TCP traffic to port 27017 (standard MongoDB port).");
    console.log("3. Ensure the username and password inside backend/.env are correct and do not contain unencoded special characters.");
    process.exit(1);
  }
};

test();
