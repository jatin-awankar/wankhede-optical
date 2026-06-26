const express = require("express");
const router = express.Router();
const { logInquiry, getInquiries, deleteInquiry } = require("../controllers/inquiryController");
const authMiddleware = require("../middleware/authMiddleware");

// Public endpoints
router.post("/", logInquiry);

// Protected admin endpoints
router.get("/", authMiddleware, getInquiries);
router.delete("/:id", authMiddleware, deleteInquiry);

module.exports = router;
