const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    createPayment,
    getMyPayments,
    getPaymentReceipt,
    downloadPaymentReceipt,
    getAllPayments
} = require("../controllers/paymentController");

router.post("/create", protect, createPayment);

router.get("/my-payments", protect, getMyPayments);

router.get("/receipt/:id", protect, getPaymentReceipt);

router.get("/download-receipt/:id", protect, downloadPaymentReceipt);

router.get("/all", protect, adminMiddleware, getAllPayments);

module.exports = router;