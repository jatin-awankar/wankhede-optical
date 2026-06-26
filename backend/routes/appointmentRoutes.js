const express = require("express");
const router = express.Router();
const { createAppointment, getAppointments, updateAppointment, deleteAppointment } = require("../controllers/appointmentController");
const authMiddleware = require("../middleware/authMiddleware");

// Public endpoints
router.post("/", createAppointment);

// Protected admin endpoints
router.get("/", authMiddleware, getAppointments);
router.put("/:id", authMiddleware, updateAppointment);
router.delete("/:id", authMiddleware, deleteAppointment);

module.exports = router;
