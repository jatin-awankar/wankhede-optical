const mongoose = require("mongoose");
const Inquiry = require("../models/Inquiry");

const isDBConnected = () => mongoose.connection.readyState === 1;

// In-memory mock inquiries database for offline testing
const mockInquiriesList = [
  {
    _id: "mock-inq-1",
    productId: "wo-101",
    productName: "Classic Aviator Gold",
    selectedColor: "Gold",
    price: 2499,
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    _id: "mock-inq-2",
    productId: "wo-103",
    productName: "Round Tortoiseshell Style",
    selectedColor: "Demi Brown",
    price: 2199,
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

// @desc    Log a new WhatsApp redirect inquiry click event
// @route   POST /api/inquiries
// @access  Public
const logInquiry = async (req, res) => {
  try {
    const { productId, productName, selectedColor, price } = req.body;

    if (!productId || !productName || !selectedColor || !price) {
      return res.status(400).json({ message: "Please supply all inquiry details: productId, productName, selectedColor, price" });
    }

    if (isDBConnected()) {
      const inquiry = await Inquiry.create({
        productId,
        productName,
        selectedColor,
        price: Number(price)
      });
      return res.status(201).json(inquiry);
    } else {
      // Mock Offline Mode
      const mockInquiry = {
        _id: "mock-inq-" + Date.now(),
        productId,
        productName,
        selectedColor,
        price: Number(price),
        timestamp: new Date().toISOString()
      };
      
      mockInquiriesList.unshift(mockInquiry);
      console.log("📈 Mock WhatsApp Inquiry Click Logged:", mockInquiry);
      return res.status(201).json({
        ...mockInquiry,
        message: "Inquiry logged successfully (Mock Offline Mode)"
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get all inquiries
// @route   GET /api/inquiries
// @access  Private (Admin only)
const getInquiries = async (req, res) => {
  try {
    if (isDBConnected()) {
      const inquiries = await Inquiry.find({}).sort({ timestamp: -1 });
      return res.status(200).json(inquiries);
    } else {
      // Return in-memory mock list
      return res.status(200).json(mockInquiriesList);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete inquiry log
// @route   DELETE /api/inquiries/:id
// @access  Private (Admin only)
const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDBConnected()) {
      const inquiry = await Inquiry.findByIdAndDelete(id);
      if (!inquiry) {
        return res.status(404).json({ message: "Inquiry not found" });
      }
      return res.status(200).json({ message: "Inquiry deleted successfully" });
    } else {
      // Mock delete
      const index = mockInquiriesList.findIndex(inq => String(inq._id) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Inquiry not found (Mock Mode)" });
      }

      const deleted = mockInquiriesList.splice(index, 1);
      console.log(`ℹ️ Mock Mode: Deleted inquiry log for "${deleted[0].productName}"`);
      return res.status(200).json({ message: "Inquiry deleted successfully (Mock Mode)" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  logInquiry,
  getInquiries,
  deleteInquiry
};
