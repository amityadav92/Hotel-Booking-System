const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    booking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking",
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        default: "Razorpay"
    },

    transactionId: {
        type: String,
        unique: true,
        sparse: true
    },

    razorpayOrderId: {
        type: String
    },

    razorpayPaymentId: {
        type: String
    },

    razorpaySignature: {
        type: String
    },

    paymentStatus: {
        type: String,
        enum: ["Success", "Failed", "Pending"],
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);
