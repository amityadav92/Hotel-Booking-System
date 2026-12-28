const Payment = require("../models/Payment");
const Booking = require("../models/Booking");
const PDFDocument = require("pdfkit");

// Create Dummy Payment
const createPayment = async (req, res) => {
    try {
        const { bookingId, paymentStatus } = req.body;

        if (!bookingId || !paymentStatus) {
            return res.status(400).json({
                success: false,
                message: "Booking ID and payment status are required"
            });
        }

        if (!["Success", "Failed", "Pending"].includes(paymentStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment status"
            });
        }

        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        if (booking.bookingStatus === "Confirmed") {
            return res.status(400).json({
                success: false,
                message: "Booking is already confirmed"
            });
        }

        const existingPayment = await Payment.findOne({
            booking: bookingId,
            paymentStatus: "Success"
        });

        if (existingPayment) {
            return res.status(400).json({
                success: false,
                message: "Payment already completed for this booking"
            });
        }

        const payment = await Payment.create({
            user: req.user.id,
            booking: bookingId,
            amount: booking.totalPrice,
            paymentMethod: "Dummy Payment",
            transactionId: "TXN" + Date.now(),
            paymentStatus
        });

        if (paymentStatus === "Success") {
            booking.bookingStatus = "Confirmed";
            await booking.save();
        }

        res.status(201).json({
            success: true,
            message: "Payment processed successfully",
            payment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get User Payment History
const getMyPayments = async (req, res) => {
    try {
        const payments = await Payment.find({
            user: req.user.id
        })
            .populate("booking")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalPayments: payments.length,
            payments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Payment Receipt
const getPaymentReceipt = async (req, res) => {
    try {
        const { id } = req.params;

        const payment = await Payment.findById(id)
            .populate("user", "name email")
            .populate({
                path: "booking",
                populate: [
                    {
                        path: "hotel",
                        select: "name location"
                    },
                    {
                        path: "room",
                        select: "roomNumber roomType price"
                    }
                ]
            });

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        if (!payment.user || payment.user._id.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        if (!payment.booking || !payment.booking.hotel || !payment.booking.room) {
            return res.status(404).json({
                success: false,
                message: "Booking details not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Payment receipt fetched successfully",
            receipt: {
                paymentId: payment._id,
                transactionId: payment.transactionId,
                customerName: payment.user.name,
                customerEmail: payment.user.email,
                hotelName: payment.booking.hotel.name,
                hotelLocation: payment.booking.hotel.location,
                roomNumber: payment.booking.room.roomNumber,
                roomType: payment.booking.room.roomType,
                checkIn: payment.booking.checkIn,
                checkOut: payment.booking.checkOut,
                guests: payment.booking.guests,
                amount: payment.amount,
                paymentMethod: payment.paymentMethod,
                paymentStatus: payment.paymentStatus,
                bookingStatus: payment.booking.bookingStatus,
                paymentDate: payment.createdAt
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Download Payment Receipt PDF
const downloadPaymentReceipt = async (req, res) => {
    try {
        const { id } = req.params;

        const payment = await Payment.findById(id)
            .populate("user", "name email")
            .populate({
                path: "booking",
                populate: [
                    {
                        path: "hotel",
                        select: "name location"
                    },
                    {
                        path: "room",
                        select: "roomNumber roomType price"
                    }
                ]
            });

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        if (!payment.user || payment.user._id.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        if (!payment.booking || !payment.booking.hotel || !payment.booking.room) {
            return res.status(404).json({
                success: false,
                message: "Booking details not found"
            });
        }

        const doc = new PDFDocument({ margin: 50 });

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename=Payment_Receipt_${payment.transactionId}.pdf`
        );

        doc.pipe(res);

        doc.fontSize(24)
            .fillColor("#2563eb")
            .text("HOTEL BOOKING", { align: "center" });

        doc.moveDown(0.5);

        doc.fontSize(16)
            .fillColor("#111827")
            .text("PAYMENT RECEIPT", { align: "center" });

        doc.moveDown(1);

        doc.fontSize(11)
            .fillColor("#000000");

        doc.text(`Transaction ID: ${payment.transactionId}`);
        doc.text(`Payment ID: ${payment._id}`);
        doc.text(`Payment Date: ${new Date(payment.createdAt).toLocaleString("en-IN")}`);

        doc.moveDown();

        doc.fontSize(14).fillColor("#2563eb").text("Customer Details");
        doc.moveDown(0.5);

        doc.fontSize(11).fillColor("#000000");
        doc.text(`Name: ${payment.user.name}`);
        doc.text(`Email: ${payment.user.email}`);

        doc.moveDown();

        doc.fontSize(14).fillColor("#2563eb").text("Hotel Details");
        doc.moveDown(0.5);

        doc.fontSize(11).fillColor("#000000");
        doc.text(`Hotel: ${payment.booking.hotel.name}`);
        doc.text(`Location: ${payment.booking.hotel.location}`);
        doc.text(`Room Number: ${payment.booking.room.roomNumber}`);
        doc.text(`Room Type: ${payment.booking.room.roomType}`);

        doc.moveDown();

        doc.fontSize(14).fillColor("#2563eb").text("Booking Details");
        doc.moveDown(0.5);

        doc.fontSize(11).fillColor("#000000");
        doc.text(`Check-in: ${new Date(payment.booking.checkIn).toLocaleDateString("en-IN")}`);
        doc.text(`Check-out: ${new Date(payment.booking.checkOut).toLocaleDateString("en-IN")}`);
        doc.text(`Guests: ${payment.booking.guests}`);

        doc.moveDown();

        doc.fontSize(14).fillColor("#2563eb").text("Payment Details");
        doc.moveDown(0.5);

        doc.fontSize(12).fillColor("#000000");
        doc.text(`Amount: Rs. ${payment.amount}`);
        doc.text(`Payment Method: ${payment.paymentMethod}`);

        doc.text(`Payment Status: ${payment.paymentStatus}`);
        doc.text(`Booking Status: ${payment.booking.bookingStatus}`);

        doc.moveDown(2);

        doc.fontSize(10)
            .fillColor("#6b7280")
            .text("Thank you for choosing our hotel booking service!", {
                align: "center"
            });

        doc.end();

    } catch (error) {
        if (!res.headersSent) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
};

// Get All Payments (Admin)
const getAllPayments = async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate("user", "name email")
            .populate("booking")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalPayments: payments.length,
            payments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPayment,
    getMyPayments,
    getPaymentReceipt,
    downloadPaymentReceipt,
    getAllPayments
};