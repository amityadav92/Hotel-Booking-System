const mongoose = require("mongoose");
require("dotenv").config();

const Hotel = require("./models/Hotel");

const updateHotelImages = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        const updates = [
            {
                name: "Trident",
                location: "Mumbai",
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
            },
            {
                name: "The Leela Palace",
                location: "Bengaluru",
                image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800"
            },
            {
                name: "The Leela Palace",
                location: "New Delhi",
                image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
            },
            {
                name: "The Leela",
                location: "Goa",
                image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800"
            }
        ];

        let updated = 0;

        for (const hotel of updates) {

            const result = await Hotel.updateOne(
                {
                    name: hotel.name,
                    location: hotel.location
                },
                {
                    $set: {
                        image: hotel.image
                    }
                }
            );

            if (result.matchedCount > 0) {
                console.log(
                    `${hotel.name} (${hotel.location}) image updated!`
                );
                updated++;
            } else {
                console.log(
                    `${hotel.name} (${hotel.location}) not found!`
                );
            }
        }

        const totalHotels = await Hotel.countDocuments();

        console.log("\nImage Update Completed!");
        console.log("Images Updated:", updated);
        console.log("Total Hotels:", totalHotels);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

updateHotelImages();