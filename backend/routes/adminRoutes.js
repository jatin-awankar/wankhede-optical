const express = require("express");
const router = express.Router();
const { loginAdmin, getDashboardStats } = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.post("/login", loginAdmin);

// Protected administrative routes
router.get("/stats", authMiddleware, getDashboardStats);

module.exports = router;
