const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  // Right Eye (OD)
  odSph: { type: String, default: "0.00" },
  odCyl: { type: String, default: "0.00" },
  odAxis: { type: String, default: "0" },
  // Left Eye (OS)
  osSph: { type: String, default: "0.00" },
  osCyl: { type: String, default: "0.00" },
  osAxis: { type: String, default: "0" },
  // Pupillary Distance
  pd: { type: String, default: "" },
  // Optional prescription slip file details
  slipUrl: { type: String, default: "" },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Prescription", prescriptionSchema);
