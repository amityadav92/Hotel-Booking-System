import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

import App from "./App.jsx";
import HotelDetails from "./pages/HotelDetails.jsx";
import Booking from "./pages/Booking.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import PaymentReceipt from "./pages/PaymentReceipt.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<App />} />

                <Route path="/hotels/:id" element={<HotelDetails />} />

                <Route path="/booking/:id" element={<Booking />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/my-bookings" element={<MyBookings />} />

                <Route
                    path="/payment-receipt/:id"
                    element={<PaymentReceipt />}
                />

            </Routes>
        </BrowserRouter>
    </StrictMode>
);