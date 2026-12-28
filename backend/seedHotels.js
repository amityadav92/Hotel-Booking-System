const mongoose = require("mongoose");
require("dotenv").config();

const Hotel = require("./models/Hotel");

const hotels = [
    {
        name: "The Oberoi",
        location: "Mumbai",
        page: "https://www.oberoihotels.com/hotels-in-mumbai/",
        description: "Luxury hotel in Mumbai offering premium hospitality.",
        price: 12000,
        rooms: 150,
        rating: 4.8
    },
    {
        name: "Trident",
        location: "Mumbai",
        page: "https://www.tridenthotels.com/hotels-in-mumbai/",
        description: "Luxury hotel with beautiful city and sea views.",
        price: 10000,
        rooms: 120,
        rating: 4.7
    },
    {
        name: "Rambagh Palace",
        location: "Jaipur",
        page: "https://www.tajhotels.com/en-in/hotels/rambagh-palace-jaipur",
        description: "Historic royal palace hotel in Jaipur.",
        price: 25000,
        rooms: 78,
        rating: 4.9
    },
    {
        name: "Umaid Bhawan Palace",
        location: "Jodhpur",
        page: "https://www.tajhotels.com/en-in/hotels/umaid-bhawan-palace-jodhpur",
        description: "Magnificent heritage palace in Jodhpur.",
        price: 30000,
        rooms: 70,
        rating: 4.9
    },
    {
        name: "Taj Lake Palace",
        location: "Udaipur",
        page: "https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur",
        description: "Beautiful marble palace situated on Lake Pichola.",
        price: 28000,
        rooms: 83,
        rating: 4.9
    },
    {
        name: "The Oberoi Udaivilas",
        location: "Udaipur",
        page: "https://www.oberoihotels.com/hotels-in-udaipur-udaivilas-resort/",
        description: "Luxury lakeside resort in Udaipur.",
        price: 26000,
        rooms: 87,
        rating: 4.9
    },
    {
        name: "ITC Grand Chola",
        location: "Chennai",
        page: "https://www.itchotels.com/in/en/itcgrandchola-chennai",
        description: "Luxury hotel inspired by Chola architecture.",
        price: 14000,
        rooms: 600,
        rating: 4.8
    },
    {
        name: "Taj Coromandel",
        location: "Chennai",
        page: "https://www.tajhotels.com/en-in/hotels/taj-coromandel-chennai",
        description: "Luxury hotel offering elegant accommodation.",
        price: 11000,
        rooms: 200,
        rating: 4.7
    },
    {
        name: "The Leela Palace",
        location: "Bengaluru",
        page: "https://www.theleela.com/the-leela-palace-bengaluru",
        description: "Luxury palace hotel in Bengaluru.",
        price: 16000,
        rooms: 357,
        rating: 4.9
    },
    {
        name: "Taj West End",
        location: "Bengaluru",
        page: "https://www.tajhotels.com/en-in/hotels/taj-west-end-bengaluru",
        description: "Heritage luxury hotel surrounded by gardens.",
        price: 13000,
        rooms: 117,
        rating: 4.8
    },
    {
        name: "The Oberoi",
        location: "New Delhi",
        page: "https://www.oberoihotels.com/hotels-in-delhi/",
        description: "Luxury hotel in the capital city.",
        price: 18000,
        rooms: 220,
        rating: 4.9
    },
    {
        name: "Taj Palace",
        location: "New Delhi",
        page: "https://www.tajhotels.com/en-in/hotels/taj-palace-new-delhi",
        description: "Premium luxury hotel in New Delhi.",
        price: 15000,
        rooms: 400,
        rating: 4.8
    },
    {
        name: "ITC Maurya",
        location: "New Delhi",
        page: "https://www.itchotels.com/in/en/itcmaurya-newdelhi",
        description: "Luxury hotel known for its exceptional hospitality.",
        price: 16000,
        rooms: 437,
        rating: 4.8
    },
    {
        name: "The Leela Palace",
        location: "New Delhi",
        page: "https://www.theleela.com/the-leela-palace-new-delhi",
        description: "Luxury palace hotel in New Delhi.",
        price: 22000,
        rooms: 254,
        rating: 4.9
    },
    {
        name: "Taj Fort Aguada",
        location: "Goa",
        page: "https://www.tajhotels.com/en-in/hotels/taj-fort-aguada-resort-and-spa-goa",
        description: "Luxury beach resort in Goa.",
        price: 17000,
        rooms: 145,
        rating: 4.8
    },
    {
        name: "Grand Hyatt",
        location: "Goa",
        page: "https://www.hyatt.com/grand-hyatt/en-US/goagh-grand-hyatt-goa",
        description: "Luxury resort offering premium accommodation in Goa.",
        price: 14000,
        rooms: 314,
        rating: 4.7
    },
    {
        name: "The Leela",
        location: "Goa",
        page: "https://www.theleela.com/the-leela-goa",
        description: "Luxury beach resort surrounded by tropical gardens.",
        price: 20000,
        rooms: 206,
        rating: 4.9
    },
    {
        name: "ITC Mughal",
        location: "Agra",
        page: "https://www.itchotels.com/in/en/itcmughal-agra",
        description: "Luxury Mughal-inspired resort in Agra.",
        price: 12000,
        rooms: 233,
        rating: 4.7
    },
    {
        name: "Taj Hotel and Convention Centre",
        location: "Agra",
        page: "https://www.tajhotels.com/en-in/hotels/taj-hotel-and-convention-centre-agra",
        description: "Luxury hotel with views of the Taj Mahal.",
        price: 11000,
        rooms: 239,
        rating: 4.7
    },
    {
        name: "Taj Falaknuma Palace",
        location: "Hyderabad",
        page: "https://www.tajhotels.com/en-in/hotels/taj-falaknuma-palace-hyderabad",
        description: "Royal palace hotel in Hyderabad.",
        price: 30000,
        rooms: 60,
        rating: 4.9
    },
    {
        name: "Taj Krishna",
        location: "Hyderabad",
        page: "https://www.tajhotels.com/en-in/hotels/taj-krishna-hyderabad",
        description: "Luxury city hotel in Hyderabad.",
        price: 12000,
        rooms: 260,
        rating: 4.7
    },
    {
        name: "Taj Bengal",
        location: "Kolkata",
        page: "https://www.tajhotels.com/en-in/hotels/taj-bengal-kolkata",
        description: "Luxury hotel in the heart of Kolkata.",
        price: 13000,
        rooms: 229,
        rating: 4.8
    },
    {
        name: "Radisson Blu",
        location: "Nashik",
        page: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-nashik",
        description: "Premium accommodation in Nashik.",
        price: 9000,
        rooms: 100,
        rating: 4.5
    },
    {
        name: "The Gateway Hotel",
        location: "Nashik",
        page: "https://www.tajhotels.com/en-in/hotels/gateway-nashik",
        description: "Comfortable luxury accommodation in Nashik.",
        price: 8000,
        rooms: 90,
        rating: 4.5
    }
];

const getImage = async (page, hotelName) => {
    const response = await fetch(page, {
        headers: {
            "User-Agent": "Mozilla/5.0"
        },
        signal: AbortSignal.timeout(20000)
    });

    if (!response.ok) {
        throw new Error("Hotel website unavailable");
    }

    const html = await response.text();

    const patterns = [
        /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
        /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
        /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
        /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i
    ];

    for (const pattern of patterns) {
        const match = html.match(pattern);

        if (match && match[1]) {
            const image = new URL(
                match[1].replace(/&amp;/g, "&"),
                page
            ).href;

            if (image.startsWith("https://")) {
                return image;
            }
        }
    }

    const hotelWords = hotelName
        .toLowerCase()
        .split(/\s+/)
        .filter(word => word.length > 3);

    const imageTags = html.match(/<img\b[^>]*>/gi) || [];

    for (const tag of imageTags) {
        const alt = tag.match(/alt=["']([^"']+)["']/i);
        const src = tag.match(/(?:src|data-src)=["']([^"']+)["']/i);

        if (!alt || !src) continue;

        const altText = alt[1].toLowerCase();

        const matchesHotel = hotelWords.some(word =>
            altText.includes(word)
        );

        if (matchesHotel) {
            const image = new URL(
                src[1].replace(/&amp;/g, "&"),
                page
            ).href;

            if (image.startsWith("https://")) {
                return image;
            }
        }
    }

    throw new Error("Hotel-specific image not found");
};

const seedHotels = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        let added = 0;
        let skipped = 0;

        for (const hotel of hotels) {
            try {
                const existing = await Hotel.findOne({
                    name: hotel.name,
                    location: hotel.location
                });

                if (existing) {
                    console.log(`${hotel.name} already exists. Skipping.`);
                    skipped++;
                    continue;
                }

                const image = await getImage(
                    hotel.page,
                    hotel.name
                );

                await Hotel.create({
                    name: hotel.name,
                    location: hotel.location,
                    description: hotel.description,
                    price: hotel.price,
                    image,
                    rooms: hotel.rooms,
                    rating: hotel.rating
                });

                console.log(`${hotel.name} added successfully!`);
                added++;

            } catch (error) {
                console.log(
                    `${hotel.name} skipped: ${error.message}`
                );

                skipped++;
            }
        }

        const totalHotels = await Hotel.countDocuments();

        console.log("\nHotel Seeding Completed!");
        console.log("New Hotels Added:", added);
        console.log("Skipped:", skipped);
        console.log("Total Hotels in Database:", totalHotels);

    } catch (error) {
        console.log("Database Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedHotels();