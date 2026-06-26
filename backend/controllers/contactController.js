const mongoose = require("mongoose");
const ContactMessage = require("../models/ContactMessage");

const isDBConnected = () => mongoose.connection.readyState === 1;

// @desc    Submit a new contact support message
// @route   POST /api/contacts
// @access  Public
const createContactMessage = async (req, res) => {
  try {
    const { name, phone, email, subject, message } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ message: "Please enter all required fields: name, phone, email, message" });
    }

    if (isDBConnected()) {
      const contact = await ContactMessage.create({
        name,
        phone,
        email,
        subject: subject || "General Inquiry",
        message
      });
      return res.status(201).json(contact);
    } else {
      // Mock Offline Fallback Mode
      const mockContact = {
        id: Date.now(),
        name,
        phone,
        email,
        subject: subject || "General Inquiry",
        message,
        timestamp: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };
      console.log("📨 Mock Contact Message Submitted:", mockContact);
      return res.status(201).json({
        ...mockContact,
        message: "Contact message received successfully (Mock Offline Mode)"
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createContactMessage
};
