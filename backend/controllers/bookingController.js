const Booking = require("../models/Booking");
const Hotel = require("../models/Hotel");
const mongoose = require("mongoose");

// Create Booking
const createBooking = async (req, res) => {
    try {
        const { hotel, room, checkIn, checkOut, guests } = req.body;

        if (!hotel || !room || !checkIn || !checkOut || guests === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(hotel) ||
            !mongoose.Types.ObjectId.isValid(room)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid hotel or room ID"
            });
        }

        const guestCount = Number(guests);

        if (!Number.isInteger(guestCount) || guestCount < 1) {
            return res.status(400).json({
                success: false,
                message: "Guests must be a valid positive integer"
            });
        }

        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);

        if (
            Number.isNaN(startDate.getTime()) ||
            Number.isNaN(endDate.getTime())
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking dates"
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (startDate < today) {
            return res.status(400).json({
                success: false,
                message: "Check-in date cannot be in the past"
            });
        }

        if (endDate <= startDate) {
            return res.status(400).json({
                success: false,
                message: "Check-out must be after check-in"
            });
        }

        const hotelData = await Hotel.findById(hotel);
        const Room = require("../models/Room");
        const roomData = await Room.findById(room);

        if (!hotelData) {
            return res.status(404).json({
                success: false,
                message: "Hotel not found"
            });
        }

        if (!roomData) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        if (roomData.hotel.toString() !== hotel) {
            return res.status(400).json({
                success: false,
                message: "Room does not belong to this hotel"
            });
        }

        if (!roomData.isAvailable) {
            return res.status(400).json({
                success: false,
                message: "Room is not available"
            });
        }

        if (guestCount > roomData.capacity) {
            return res.status(400).json({
                success: false,
                message: "Guests exceed room capacity"
            });
        }

        const existingBooking = await Booking.findOne({
            room,
            bookingStatus: { $in: ["Pending", "Confirmed"] },
            checkIn: { $lt: endDate },
            checkOut: { $gt: startDate }
        });

        if (existingBooking) {
            return res.status(400).json({
                success: false,
                message: "Room is already booked for these dates"
            });
        }

        const totalDays = Math.ceil(
            (endDate - startDate) / (1000 * 60 * 60 * 24)
        );

        const totalPrice = totalDays * roomData.price;

        const booking = await Booking.create({
            user: req.user.id,
            hotel,
            room,
            checkIn: startDate,
            checkOut: endDate,
            guests: guestCount,
            totalPrice
        });

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating booking",
            error: error.message
        });
    }
};


// Get All Bookings (Admin)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("hotel")
            .populate("room")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "All bookings fetched successfully",
            totalBookings: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching bookings",
            error: error.message
        });
    }
};


// Get Single Booking
const getSingleBooking = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id)
            .populate("user", "name email")
            .populate("hotel")
            .populate("room");

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            booking.user._id.toString() !== req.user.id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to view this booking"
            });
        }

        res.status(200).json({
            success: true,
            message: "Booking fetched successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching booking",
            error: error.message
        });
    }
};


// Get User Booking History with Status Filter
const getUserBookings = async (req, res) => {
    try {
        const { status } = req.query;

        const allowedStatus = ["Pending", "Confirmed", "Cancelled"];

        if (status && !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking status"
            });
        }

        const filter = {
            user: req.user.id
        };

        if (status) {
            filter.bookingStatus = status;
        }

        const bookings = await Booking.find(filter)
            .populate("hotel")
            .populate("room")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Booking history fetched successfully",
            totalBookings: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching booking history",
            error: error.message
        });
    }
};


// Update Booking Status (Admin)
const updateBookingStatus = async (req, res) => {
    try {
        const { bookingStatus } = req.body;

        if (!["Pending", "Confirmed", "Cancelled"].includes(bookingStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking status"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        booking.bookingStatus = bookingStatus;

        await booking.save();

        res.status(200).json({
            success: true,
            message: "Booking status updated successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating booking status",
            error: error.message
        });
    }
};


// Cancel Booking (User)
const cancelBooking = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.user.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You cannot cancel this booking"
            });
        }

        if (booking.bookingStatus === "Cancelled") {
            return res.status(400).json({
                success: false,
                message: "Booking is already cancelled"
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const checkIn = new Date(booking.checkIn);
        checkIn.setHours(0, 0, 0, 0);

        if (today >= checkIn) {
            return res.status(400).json({
                success: false,
                message: "Booking cannot be cancelled on or after check-in date"
            });
        }

        booking.bookingStatus = "Cancelled";

        await booking.save();

        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error cancelling booking",
            error: error.message
        });
    }
};


// Delete Booking (Admin)
const deleteBooking = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        await Booking.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Booking deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting booking",
            error: error.message
        });
    }
};


module.exports = {
    createBooking,
    getAllBookings,
    getSingleBooking,
    getUserBookings,
    updateBookingStatus,
    cancelBooking,
    deleteBooking
};