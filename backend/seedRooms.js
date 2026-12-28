const mongoose = require("mongoose");
require("dotenv").config();

const Hotel = require("./models/Hotel");
const Room = require("./models/Room");

const roomTypes = [
    {
        roomNumber: "STD-01",
        roomType: "Standard",
        priceMultiplier: 0.7,
        capacity: 2,
        description: "Comfortable standard room."
    },
    {
        roomNumber: "DLX-01",
        roomType: "Deluxe",
        priceMultiplier: 0.85,
        capacity: 2,
        description: "Spacious deluxe room with premium facilities."
    },
    {
        roomNumber: "PRM-01",
        roomType: "Premium",
        priceMultiplier: 1,
        capacity: 3,
        description: "Premium room with luxury facilities."
    },
    {
        roomNumber: "STE-01",
        roomType: "Suite",
        priceMultiplier: 1.5,
        capacity: 4,
        description: "Luxury suite with spacious accommodation."
    }
];

const seedRooms = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        const hotels = await Hotel.find();

        console.log("Total Hotels:", hotels.length);

        let added = 0;
        let skipped = 0;

        for (const hotel of hotels) {

            for (const type of roomTypes) {

                const existingRoom = await Room.findOne({
                    hotel: hotel._id,
                    roomType: type.roomType
                });

                if (existingRoom) {
                    console.log(
                        `${hotel.name} - ${type.roomType} already exists.`
                    );

                    skipped++;
                    continue;
                }

                const price = Math.round(
                    hotel.price * type.priceMultiplier
                );

                await Room.create({
                    hotel: hotel._id,
                    roomNumber: type.roomNumber,
                    roomType: type.roomType,
                    price,
                    capacity: type.capacity,
                    description: type.description,
                    image: hotel.image,
                    isAvailable: true
                });

                console.log(
                    `${hotel.name} - ${type.roomType} added successfully!`
                );

                added++;
            }
        }

        const totalRooms = await Room.countDocuments();

        console.log("\nRoom Seeding Completed!");
        console.log("New Rooms Added:", added);
        console.log("Skipped:", skipped);
        console.log("Total Rooms:", totalRooms);

    } catch (error) {
        console.log("Database Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedRooms();