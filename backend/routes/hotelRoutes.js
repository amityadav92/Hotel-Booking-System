const express = require("express");
const router = express.Router();

const hotelController = require("../controllers/hotelController");

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Create Hotel
router.post("/", hotelController.createHotel);

// Get All Hotels
router.get("/", hotelController.getAllHotels);

// Get All Hotels (Admin Only)
router.get(
    "/admin/all",
    protect,
    adminMiddleware,
    hotelController.getAllHotelsAdmin
);

// Get Hotel By ID
router.get("/:id", hotelController.getHotelById);

// Update Hotel
router.put("/:id", hotelController.updateHotel);

// Delete Hotel
router.delete("/:id", hotelController.deleteHotel);

module.exports = router;