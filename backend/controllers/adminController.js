const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const Product = require("../models/Product");
const Review = require("../models/Review");
const Appointment = require("../models/Appointment");
const Inquiry = require("../models/Inquiry");
const ContactMessage = require("../models/ContactMessage");

const isDBConnected = () => mongoose.connection.readyState === 1;

// @desc    Admin Login
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please provide both email and password" });
  }

  try {
    let adminUser = null;
    const secret = process.env.JWT_SECRET || "wankhede_optical_jwt_secret_key_2026_premium";

    if (isDBConnected()) {
      adminUser = await Admin.findOne({ email });
      if (!adminUser) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      const isMatch = await bcrypt.compare(password, adminUser.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
      }
    } else {
      // Offline mock fallback credentials
      const mockEmail = "admin@wankhedeoptical.com";
      const mockPassword = "admin_password_123";
      
      if (email.toLowerCase() === mockEmail && password === mockPassword) {
        adminUser = {
          _id: "mock-admin-id-12345",
          name: "Wankhede Admin (Offline Mode)",
          email: mockEmail,
          role: "admin"
        };
        console.log("ℹ️ Successful admin login via offline fallback credentials.");
      } else {
        return res.status(400).json({ message: "Invalid credentials in offline fallback mode" });
      }
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: adminUser._id, name: adminUser.name, email: adminUser.email, role: adminUser.role },
      secret,
      { expiresIn: "24h" }
    );

    res.status(200).json({
      token,
      admin: {
        id: adminUser._id,
        name: adminUser.name,
        email: adminUser.email,
        role: adminUser.role
      }
    });

  } catch (error) {
    console.error(`Login Error: ${error.message}`);
    res.status(500).json({ message: "Server error during administrative login" });
  }
};

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private (Admin only)
const getDashboardStats = async (req, res) => {
  try {
    if (isDBConnected()) {
      const totalProducts = await Product.countDocuments({});
      const totalReviews = await Review.countDocuments({});
      const totalAppointments = await Appointment.countDocuments({});
      const totalInquiries = await Inquiry.countDocuments({});
      const totalContacts = await ContactMessage.countDocuments({});

      // Get recent appointments
      const recentAppointments = await Appointment.find({})
        .sort({ createdAt: -1 })
        .limit(5);

      // Get recent inquiries
      const recentInquiries = await Inquiry.find({})
        .sort({ timestamp: -1 })
        .limit(5);

      res.status(200).json({
        stats: {
          products: totalProducts,
          reviews: totalReviews,
          appointments: totalAppointments,
          inquiries: totalInquiries,
          contacts: totalContacts
        },
        recentAppointments,
        recentInquiries
      });
    } else {
      // Mock stats fallback for testing
      res.status(200).json({
        stats: {
          products: 30,
          reviews: 14,
          appointments: 8,
          inquiries: 24,
          contacts: 6
        },
        recentAppointments: [
          {
            _id: "mock-appt-1",
            name: "Raj Awankar",
            phone: "+91 94229 06969",
            email: "raj@example.com",
            date: new Date(Date.now() + 86400000 * 2), // tomorrow
            timeSlot: "11:00 AM - 12:00 PM",
            status: "Pending"
          },
          {
            _id: "mock-appt-2",
            name: "Sneha Deshmukh",
            phone: "+91 98765 43210",
            email: "sneha@example.com",
            date: new Date(Date.now() + 86400000 * 3),
            timeSlot: "02:00 PM - 03:00 PM",
            status: "Confirmed"
          }
        ],
        recentInquiries: [
          {
            _id: "mock-inq-1",
            productId: "wo-001",
            productName: "Classic Aviator Gold",
            selectedColor: "Gold",
            price: 2499,
            timestamp: new Date()
          },
          {
            _id: "mock-inq-2",
            productId: "wo-004",
            productName: "Sporty Wrap Sunglasses",
            selectedColor: "Matte Black",
            price: 1899,
            timestamp: new Date(Date.now() - 3600000 * 3)
          }
        ]
      });
    }
  } catch (error) {
    console.error(`Stats Fetch Error: ${error.message}`);
    res.status(500).json({ message: "Server error retrieving administrative statistics" });
  }
};

module.exports = {
  loginAdmin,
  getDashboardStats
};
