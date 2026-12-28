const Room = require("../models/Room");
const Hotel = require("../models/Hotel");
const Booking = require("../models/Booking");
const mongoose = require("mongoose");

// Create Room
const createRoom = async (req, res) => {
    try {
        const {
            hotel,
            roomNumber,
            roomType,
            price,
            capacity,
            description,
            image
        } = req.body;

        if (!hotel || !roomNumber || !roomType || price == null || capacity == null) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(hotel)) {
            return res.status(400).json({
                success: false,
                message: "Invalid hotel ID"
            });
        }

        const existingHotel = await Hotel.findById(hotel);

        if (!existingHotel) {
            return res.status(404).json({
                success: false,
                message: "Hotel not found"
            });
        }

        const room = await Room.create({
            hotel,
            roomNumber,
            roomType,
            price,
            capacity,
            description,
            image
        });

        res.status(201).json({
            success: true,
            message: "Room created successfully",
            room
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Rooms
const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find().populate("hotel");

        res.status(200).json({
            success: true,
            message: "Rooms fetched successfully",
            totalRooms: rooms.length,
            rooms
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Single Room
const getRoomById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        const room = await Room.findById(req.params.id).populate("hotel");

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room fetched successfully",
            room
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Room
const updateRoom = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).populate("hotel");

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room updated successfully",
            room
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Room
const deleteRoom = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        const existingBooking = await Booking.findOne({
            room: req.params.id,
            bookingStatus: { $in: ["Pending", "Confirmed"] }
        });

        if (existingBooking) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete room with active bookings"
            });
        }

        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Room Availability
const updateRoomAvailability = async (req, res) => {
    try {
        const { isAvailable } = req.body;

        if (typeof isAvailable !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "isAvailable must be true or false"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        const room = await Room.findByIdAndUpdate(
            req.params.id,
            { isAvailable },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room availability updated successfully",
            room
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Filter Rooms
const filterRooms = async (req, res) => {
    try {
        const {
            roomType,
            minPrice,
            maxPrice,
            capacity,
            isAvailable,
            hotel
        } = req.query;

        const filter = {};

        if (roomType) filter.roomType = roomType;

        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        if (capacity) filter.capacity = Number(capacity);

        if (isAvailable !== undefined) {
            filter.isAvailable = isAvailable === "true";
        }

        if (hotel) filter.hotel = hotel;

        const rooms = await Room.find(filter).populate("hotel");

        res.status(200).json({
            success: true,
            message: "Rooms filtered successfully",
            totalRooms: rooms.length,
            rooms
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Rooms (Admin)
const getAllRoomsAdmin = async (req, res) => {
    try {
        const rooms = await Room.find()
            .populate("hotel", "name location");

        res.status(200).json({
            success: true,
            message: "All rooms fetched successfully",
            totalRooms: rooms.length,
            rooms
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Check Room Availability By Dates
const checkRoomAvailability = async (req, res) => {
    try {
        const { checkIn, checkOut } = req.query;

        const roomId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(roomId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        if (!checkIn || !checkOut) {
            return res.status(400).json({
                success: false,
                message: "Please provide check-in and check-out dates"
            });
        }

        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);

        if (
            Number.isNaN(startDate.getTime()) ||
            Number.isNaN(endDate.getTime()) ||
            endDate <= startDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking dates"
            });
        }

        const room = await Room.findById(roomId);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        if (!room.isAvailable) {
            return res.status(200).json({
                success: true,
                available: false,
                message: "Room is disabled by admin"
            });
        }

        const existingBooking = await Booking.findOne({
            room: roomId,
            bookingStatus: { $in: ["Pending", "Confirmed"] },
            checkIn: { $lt: endDate },
            checkOut: { $gt: startDate }
        });

        if (existingBooking) {
            return res.status(200).json({
                success: true,
                available: false,
                message: "Room is already booked for these dates"
            });
        }

        res.status(200).json({
            success: true,
            available: true,
            message: "Room is available for these dates"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom,
    updateRoomAvailability,
    filterRooms,
    getAllRoomsAdmin,
    checkRoomAvailability
};