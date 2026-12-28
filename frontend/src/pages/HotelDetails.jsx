import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./HotelDetails.css";

function HotelDetails() {
    const { id } = useParams();

    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/hotels/${id}`
                );

                if (!response.ok) {
                    throw new Error("Hotel not found");
                }

                const data = await response.json();

                setHotel(data.hotel);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHotel();
    }, [id]);

    if (loading) {
        return <div className="details-message">Loading hotel details...</div>;
    }

    if (error || !hotel) {
        return (
            <div className="details-message">
                <h2>{error || "Hotel not found"}</h2>
                <Link to="/">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="details-page">

            <nav className="details-navbar">
                <Link to="/" className="details-logo">
                    Stay<span>Ease.</span>
                </Link>

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>
            </nav>

            <div className="details-container">

                <div className="details-image">
                    <img
                        src={hotel.image}
                        alt={hotel.name}
                    />
                </div>

                <div className="details-content">

                    <span className="details-tag">
                        HOTEL DETAILS
                    </span>

                    <h1>{hotel.name}</h1>

                    <p className="details-location">
                        📍 {hotel.location}
                    </p>

                    <div className="details-rating">
                        ⭐ {hotel.rating || "New"} Rating
                    </div>

                    <div className="details-description">
                        <h3>About This Hotel</h3>
                        <p>{hotel.description}</p>
                    </div>

                    <div className="details-info">

                        <div>
                            <span>Available Rooms</span>
                            <h3>{hotel.rooms}</h3>
                        </div>

                        <div>
                            <span>Price Per Night</span>
                            <h3>
                                ₹{Number(hotel.price).toLocaleString("en-IN")}
                            </h3>
                        </div>

                    </div>

                    <Link
                        to={`/booking/${hotel._id}`}
                        className="book-now-btn"
                    >
                        Book Now →
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default HotelDetails;