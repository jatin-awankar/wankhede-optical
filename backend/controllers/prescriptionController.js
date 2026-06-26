const mongoose = require("mongoose");
const Prescription = require("../models/Prescription");

const isDBConnected = () => mongoose.connection.readyState === 1;

// @desc    Log a customer prescription detail
// @route   POST /api/prescriptions
// @access  Public
const createPrescription = async (req, res) => {
  try {
    const { name, phone, odSph, odCyl, odAxis, osSph, osCyl, osAxis, pd, slipUrl } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Please fill in all required customer details: name, phone" });
    }

    if (isDBConnected()) {
      const prescription = await Prescription.create({
        name,
        phone,
        odSph: odSph || "0.00",
        odCyl: odCyl || "0.00",
        odAxis: odAxis || "0",
        osSph: osSph || "0.00",
        osCyl: osCyl || "0.00",
        osAxis: osAxis || "0",
        pd: pd || "",
        slipUrl: slipUrl || ""
      });
      return res.status(201).json(prescription);
    } else {
      // Mock Offline Fallback Mode
      const mockPrescription = {
        id: Date.now(),
        name,
        phone,
        odSph: odSph || "0.00",
        odCyl: odCyl || "0.00",
        odAxis: odAxis || "0",
        osSph: osSph || "0.00",
        osCyl: osCyl || "0.00",
        osAxis: osAxis || "0",
        pd: pd || "",
        slipUrl: slipUrl || "",
        timestamp: new Date().toISOString()
      };
      console.log("📝 Mock Prescription Logged:", mockPrescription);
      return res.status(201).json({
        ...mockPrescription,
        message: "Prescription submitted successfully (Mock Offline Mode)"
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPrescription
};
