const mongoose = require("mongoose");
const Appointment = require("../models/Appointment");

const isDBConnected = () => mongoose.connection.readyState === 1;

// In-memory mock appointments database for offline testing
const mockAppointmentsList = [
  {
    _id: "mock-appt-1",
    name: "Raj Awankar",
    phone: "9422906969",
    email: "raj@example.com",
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    timeSlot: "11:00 AM - 12:00 PM",
    status: "Pending",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    _id: "mock-appt-2",
    name: "Amit Sharma",
    phone: "9876543210",
    email: "amit@example.com",
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    timeSlot: "03:00 PM - 04:00 PM",
    status: "Confirmed",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  }
];

// @desc    Book a new eye test appointment
// @route   POST /api/appointments
// @access  Public
const createAppointment = async (req, res) => {
  try {
    const { name, phone, email, date, timeSlot } = req.body;

    if (!name || !phone || !date || !timeSlot) {
      return res.status(400).json({ message: "Please fill in all required fields: name, phone, date, timeSlot" });
    }

    const bookingDate = new Date(date);
    if (isNaN(bookingDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format. Please submit a valid date." });
    }
    
    const day = bookingDate.getDay(); // 0 = Sunday, 6 = Saturday
    if (day !== 0 && day !== 6) {
      return res.status(400).json({ message: "Free eye testing is only available on Saturdays and Sundays. Please select a weekend date." });
    }

    if (isDBConnected()) {
      const appointment = await Appointment.create({
        name,
        phone,
        email,
        date,
        timeSlot,
        status: "Pending"
      });
      return res.status(201).json(appointment);
    } else {
      // Mock Offline Mode
      const mockAppointment = {
        _id: "mock-appt-" + Date.now(),
        name,
        phone,
        email,
        date,
        timeSlot,
        status: "Pending",
        createdAt: new Date().toISOString()
      };
      
      mockAppointmentsList.unshift(mockAppointment);
      console.log("📅 Mock Appointment Saved:", mockAppointment);
      return res.status(201).json({
        ...mockAppointment,
        message: "Appointment booked successfully (Mock Offline Mode)"
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private (Admin only)
const getAppointments = async (req, res) => {
  try {
    if (isDBConnected()) {
      const appointments = await Appointment.find({}).sort({ date: 1, timeSlot: 1 });
      return res.status(200).json(appointments);
    } else {
      // Return in-memory mock list sorted by date
      const sorted = [...mockAppointmentsList].sort((a, b) => new Date(a.date) - new Date(b.date));
      return res.status(200).json(sorted);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private (Admin only)
const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    if (isDBConnected()) {
      const appointment = await Appointment.findById(id);
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }

      appointment.status = status;
      await appointment.save();
      return res.status(200).json(appointment);
    } else {
      // Mock update
      const index = mockAppointmentsList.findIndex(a => String(a._id) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Appointment not found (Mock Mode)" });
      }

      mockAppointmentsList[index].status = status;
      console.log(`ℹ️ Mock Mode: Updated appointment status for "${mockAppointmentsList[index].name}" to "${status}"`);
      return res.status(200).json(mockAppointmentsList[index]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private (Admin only)
const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDBConnected()) {
      const appointment = await Appointment.findByIdAndDelete(id);
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      return res.status(200).json({ message: "Appointment deleted successfully" });
    } else {
      // Mock delete
      const index = mockAppointmentsList.findIndex(a => String(a._id) === String(id));
      if (index === -1) {
        return res.status(404).json({ message: "Appointment not found (Mock Mode)" });
      }

      const deleted = mockAppointmentsList.splice(index, 1);
      console.log(`ℹ️ Mock Mode: Deleted appointment booking for "${deleted[0].name}"`);
      return res.status(200).json({ message: "Appointment deleted successfully (Mock Mode)" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment
};
