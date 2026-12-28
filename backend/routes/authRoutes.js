const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserProfile
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Profile API
router.get("/profile", protect, getUserProfile);

module.exports = router;