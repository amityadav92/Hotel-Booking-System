const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getAllBookings
} = require("../controllers/bookingController");

const {
    getDashboardStats,
    getRecentBookings,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser
} = require("../controllers/adminController");

// Get All Bookings
router.get("/bookings", protect, adminMiddleware, getAllBookings);

// Dashboard Statistics
router.get("/dashboard", protect, adminMiddleware, getDashboardStats);

// Recent Bookings
router.get("/recent-bookings", protect, adminMiddleware, getRecentBookings);

// Get All Users
router.get("/users", protect, adminMiddleware, getAllUsers);

// Get Single User
router.get("/users/:id", protect, adminMiddleware, getSingleUser);

// Update User
router.put("/users/:id", protect, adminMiddleware, updateUser);

// Delete User
router.delete("/users/:id", protect, adminMiddleware, deleteUser);

module.exports = router;
