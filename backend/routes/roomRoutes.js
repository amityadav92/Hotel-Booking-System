const express = require("express");
const router = express.Router();

const roomController = require("../controllers/roomController");

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/", roomController.getAllRooms);

router.get("/filter/search", roomController.filterRooms);

router.get(
    "/admin/all",
    protect,
    adminMiddleware,
    roomController.getAllRoomsAdmin
);

// Check Room Availability
router.get(
    "/:id/availability",
    roomController.checkRoomAvailability
);

router.post(
    "/",
    protect,
    adminMiddleware,
    roomController.createRoom
);

router.get("/:id", roomController.getRoomById);

router.put(
    "/:id",
    protect,
    adminMiddleware,
    roomController.updateRoom
);

router.delete(
    "/:id",
    protect,
    adminMiddleware,
    roomController.deleteRoom
);

router.patch(
    "/:id/availability",
    protect,
    adminMiddleware,
    roomController.updateRoomAvailability
);

module.exports = router;