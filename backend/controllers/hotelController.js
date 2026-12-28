const Hotel = require("../models/Hotel");

// Create Hotel
const createHotel = async (req, res) => {
    try {
        const {
            name,
            location,
            description,
            price,
            image,
            rooms,
            rating
        } = req.body;

        if (!name || !location || !description || price == null || rooms == null) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const hotel = await Hotel.create({
            name,
            location,
            description,
            price,
            image,
            rooms,
            rating
        });

        res.status(201).json({
            message: "Hotel created successfully",
            hotel
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get All Hotels
const getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find();

        res.status(200).json({
            message: "Hotels fetched successfully",
            totalHotels: hotels.length,
            hotels
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get Hotel By ID
const getHotelById = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);

        if (!hotel) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        res.status(200).json({
            message: "Hotel fetched successfully",
            hotel
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid Hotel ID",
            error: error.message
        });
    }
};

// Update Hotel
const updateHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!hotel) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        res.status(200).json({
            message: "Hotel updated successfully",
            hotel
        });

    } catch (error) {
        res.status(400).json({
            message: "Update failed",
            error: error.message
        });
    }
};

// Delete Hotel
const deleteHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findByIdAndDelete(req.params.id);

        if (!hotel) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        res.status(200).json({
            message: "Hotel deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Delete failed",
            error: error.message
        });
    }
};

// Get All Hotels (Admin)
const getAllHotelsAdmin = async (req, res) => {
    try {
        const hotels = await Hotel.find();

        res.status(200).json({
            success: true,
            message: "All hotels fetched successfully",
            totalHotels: hotels.length,
            hotels
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Export Controllers
module.exports = {
    createHotel,
    getAllHotels,
    getHotelById,
    updateHotel,
    deleteHotel,
    getAllHotelsAdmin
};