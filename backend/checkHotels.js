require("dotenv").config();

const mongoose = require("mongoose");
const Hotel = require("./models/Hotel");

const checkHotels = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        const hotels = await Hotel.find({}, "name location image");

        console.log("\nTotal Hotels:", hotels.length);

        hotels.forEach((hotel, index) => {
            console.log(`\n${index + 1}. ${hotel.name}`);
            console.log("Location:", hotel.location);
            console.log("Image:", hotel.image);
        });

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

checkHotels();