import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./Booking.css";

function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [hotel, setHotel] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [room, setRoom] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState(1);
    const [paymentStatus, setPaymentStatus] = useState("Success");

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [hotelResponse, roomResponse] = await Promise.all([
                    fetch(`https://stayease-backend-0epo.onrender.com/api/hotels/${id}`),
                    fetch("https://stayease-backend-0epo.onrender.com/api/rooms")
                ]);

                const hotelData = await hotelResponse.json();
                const roomData = await roomResponse.json();

                if (!hotelResponse.ok || !hotelData.hotel) {
                    throw new Error("Hotel not found");
                }

                if (!roomResponse.ok) {
                    throw new Error("Unable to fetch rooms");
                }

                setHotel(hotelData.hotel);

                const availableRooms = (roomData.rooms || []).filter(
                    (item) =>
                        item.hotel?._id === id ||
                        item.hotel === id
                );

                setRooms(availableRooms);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const selectedRoom = rooms.find((item) => item._id === room);

    const calculateDays = () => {
        if (!checkIn || !checkOut) return 0;

        const difference =
            new Date(checkOut) - new Date(checkIn);

        return Math.ceil(difference / (1000 * 60 * 60 * 24));
    };

    const totalPrice = selectedRoom
        ? calculateDays() * selectedRoom.price
        : 0;

    const handleBooking = async (e) => {
        e.preventDefault();

        if (processing) return;

        setMessage("");
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        if (!room || !selectedRoom) {
            setError("Please select a room");
            return;
        }

        if (!checkIn || !checkOut || calculateDays() <= 0) {
            setError("Please select valid check-in and check-out dates");
            return;
        }

        if (Number(guests) > selectedRoom.capacity) {
            setError("Guests exceed room capacity");
            return;
        }

        if (Number(guests) < 1) {
            setError("At least one guest is required");
            return;
        }

        try {
            setProcessing(true);

            // Create Booking

            const bookingResponse = await fetch(
                "https://stayease-backend-0epo.onrender.com/api/bookings",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        hotel: id,
                        room,
                        checkIn,
                        checkOut,
                        guests: Number(guests)
                    })
                }
            );

            const bookingData = await bookingResponse.json();

            if (!bookingResponse.ok) {
                throw new Error(
                    bookingData.message || "Booking failed"
                );
            }

            const bookingId = bookingData.booking._id;

            // Process Payment

            const paymentResponse = await fetch(
                "https://stayease-backend-0epo.onrender.com/api/payments/create",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        bookingId,
                        paymentStatus
                    })
                }
            );

            const paymentData = await paymentResponse.json();

            if (!paymentResponse.ok) {
                throw new Error(
                    paymentData.message || "Payment failed"
                );
            }

            // Check Payment Response

            if (!paymentData.payment?._id) {
                throw new Error("Payment ID not received from server");
            }

            if (paymentStatus === "Success") {
                setMessage("Payment successful! Booking confirmed.");
            } else {
                setMessage("Payment failed. Booking is still pending.");
            }

            // Navigate to Receipt Page

            setTimeout(() => {
                navigate(`/payment-receipt/${paymentData.payment._id}`);
            }, 1500);

        } catch (err) {
            setError(err.message);
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="booking-message">
                Loading...
            </div>
        );
    }

    if (error && !hotel) {
        return (
            <div className="booking-message">
                {error}
            </div>
        );
    }

    return (
        <div className="booking-page">

            <nav className="booking-navbar">

                <Link to="/" className="booking-logo">
                    Stay<span>Ease.</span>
                </Link>

                <Link to={`/hotels/${id}`}>
                    ← Back to Hotel
                </Link>

            </nav>

            <div className="booking-container">

                <div className="booking-heading">
                    <h1>Complete Your Booking</h1>
                    <p>Choose your room and booking dates.</p>
                </div>

                <div className="booking-card">

                    <div className="booking-hotel-info">
                        <h2>{hotel.name}</h2>
                        <p>📍 {hotel.location}</p>
                    </div>

                    <form onSubmit={handleBooking}>

                        <label>Select Room</label>

                        <select
                            value={room}
                            onChange={(e) => setRoom(e.target.value)}
                            required
                        >
                            <option value="">Choose a room</option>

                            {rooms.map((item) => (
                                <option
                                    key={item._id}
                                    value={item._id}
                                    disabled={!item.isAvailable}
                                >
                                    {item.roomType} - Room {item.roomNumber}
                                    {" - ₹"}{item.price}/night
                                    {!item.isAvailable ? " (Unavailable)" : ""}
                                </option>
                            ))}

                        </select>

                        {selectedRoom && (
                            <div className="selected-room">

                                {selectedRoom.image && (
                                    <img
                                        src={selectedRoom.image}
                                        alt={selectedRoom.roomType}
                                    />
                                )}

                                <h3>{selectedRoom.roomType}</h3>

                                <p>{selectedRoom.description}</p>

                                <p>
                                    Capacity: {selectedRoom.capacity} Guests
                                </p>

                                <p>
                                    ₹{selectedRoom.price} / Night
                                </p>

                            </div>
                        )}

                        <div className="booking-form-row">

                            <div>
                                <label>Check-in</label>

                                <input
                                    type="date"
                                    value={checkIn}
                                    min={new Date().toISOString().split("T")[0]}
                                    onChange={(e) => setCheckIn(e.target.value)}
                                    required
                                />
                            </div>

                            <div>
                                <label>Check-out</label>

                                <input
                                    type="date"
                                    value={checkOut}
                                    min={checkIn || new Date().toISOString().split("T")[0]}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                        <label>Number of Guests</label>

                        <input
                            type="number"
                            min="1"
                            max={selectedRoom?.capacity || 1}
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                            required
                        />

                        <div className="booking-summary">

                            <p>
                                Total Nights:
                                <strong> {calculateDays()}</strong>
                            </p>

                            <h2>
                                Total Price: ₹
                                {totalPrice.toLocaleString("en-IN")}
                            </h2>

                        </div>

                        <div className="payment-section">

                            <h3>Payment Details</h3>

                            <p>Payment Method: Dummy Payment</p>

                            <label>Test Payment Status</label>

                            <select
                                value={paymentStatus}
                                onChange={(e) => setPaymentStatus(e.target.value)}
                            >
                                <option value="Success">
                                    Successful Payment
                                </option>

                                <option value="Failed">
                                    Failed Payment
                                </option>
                            </select>

                        </div>

                        {error && (
                            <p className="booking-error">
                                {error}
                            </p>
                        )}

                        {message && (
                            <p className="booking-success">
                                {message}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="confirm-booking-btn"
                            disabled={processing}
                        >
                            {processing
                                ? "Processing Payment..."
                                : "Confirm Booking & Pay"}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Booking;