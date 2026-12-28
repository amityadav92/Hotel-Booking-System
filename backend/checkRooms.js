const mongoose = require("mongoose");
require("dotenv").config();

const Hotel = require("./models/Hotel");
const Room = require("./models/Room");

const checkRooms = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        const rooms = await Room.find().populate(
            "hotel",
            "name location"
        );

        console.log("\nTotal Rooms:", rooms.length);

        rooms.forEach((room, index) => {
            console.log(`\n${index + 1}. Room Number:`, room.roomNumber);
            console.log("Room Type:", room.roomType);
            console.log("Price:", room.price);
            console.log("Hotel:", room.hotel?.name);
            console.log("Location:", room.hotel?.location);
        });

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

checkRooms();