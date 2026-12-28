const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
    {
        hotel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hotel",
            required: true
        },

        roomNumber: {
            type: String,
            required: true
        },

        roomType: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        capacity: {
            type: Number,
            required: true
        },

        description: {
            type: String,
            default: ""
        },

        image: {
            type: String,
            default: ""
        },

        isAvailable: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Room", roomSchema);