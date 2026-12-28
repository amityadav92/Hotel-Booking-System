const express = require("express");
const router = express.Router();

const {
    createBooking,
    getAllBookings,
    getSingleBooking,
    getUserBookings,
    updateBookingStatus,
    cancelBooking,
    deleteBooking
} = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// User Routes
router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getUserBookings);
router.patch("/:id/cancel", protect, cancelBooking);

// Admin Routes
router.get("/", protect, adminMiddleware, getAllBookings);
router.put("/:id/status", protect, adminMiddleware, updateBookingStatus);
router.delete("/:id", protect, adminMiddleware, deleteBooking);

// Single Booking
router.get("/:id", protect, getSingleBooking);

module.exports = router;
