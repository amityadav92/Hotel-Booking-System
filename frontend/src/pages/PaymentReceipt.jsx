import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./PaymentReceipt.css";

function PaymentReceipt() {

    const { id } = useParams();

    const [receipt, setReceipt] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {

        const fetchReceipt = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await fetch(
                    `https://stayease-backend-0epo.onrender.com/api/payments/receipt/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch receipt");
                }

                setReceipt(data.receipt);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }

        };

        fetchReceipt();

    }, [id]);

    const downloadReceipt = async () => {

        try {

            setDownloading(true);

            const token = localStorage.getItem("token");

            const response = await fetch(
                `https://stayease-backend-0epo.onrender.com/api/payments/download-receipt/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Unable to download receipt");
            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = `Payment_Receipt_${receipt.transactionId}.pdf`;

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        } catch (err) {

            alert(err.message);

        } finally {

            setDownloading(false);

        }

    };

    if (loading) {
        return <div className="receipt-message">Loading Receipt...</div>;
    }

    if (error) {
        return <div className="receipt-message">{error}</div>;
    }

    if (!receipt) {
        return <div className="receipt-message">Receipt not found.</div>;
    }

    const isSuccess = receipt.paymentStatus === "Success";

    return (

        <div className="receipt-page">

            <nav className="receipt-navbar">

                <Link to="/" className="receipt-logo">
                    Stay<span>Ease.</span>
                </Link>

                <Link to="/my-bookings">
                    My Bookings
                </Link>

            </nav>

            <div className="receipt-container">

                <div className="receipt-card">

                    <div className={`receipt-header ${isSuccess ? "success" : "failed"}`}>

                        <div className="receipt-icon">
                            {isSuccess ? "✓" : "✕"}
                        </div>

                        <h1>
                            {isSuccess
                                ? "Payment Successful!"
                                : "Payment Failed"}
                        </h1>

                        <p>
                            {isSuccess
                                ? "Your booking has been confirmed."
                                : "Your payment was unsuccessful."}
                        </p>

                    </div>

                    <div className="receipt-body">

                        <div className="receipt-amount">

                            <span>Total Amount</span>

                            <h2>
                                ₹{Number(receipt.amount).toLocaleString("en-IN")}
                            </h2>

                        </div>

                        <div className="receipt-section">

                            <h3>Transaction Details</h3>

                            <div className="receipt-row">
                                <span>Transaction ID</span>
                                <strong>{receipt.transactionId}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Payment ID</span>
                                <strong>{receipt.paymentId}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Payment Method</span>
                                <strong>{receipt.paymentMethod}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Payment Date</span>
                                <strong>
                                    {new Date(receipt.paymentDate).toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div className="receipt-row">
                                <span>Payment Status</span>
                                <strong className={isSuccess ? "text-success" : "text-failed"}>
                                    {receipt.paymentStatus}
                                </strong>
                            </div>

                        </div>

                        <div className="receipt-section">

                            <h3>Customer Details</h3>

                            <div className="receipt-row">
                                <span>Name</span>
                                <strong>{receipt.customerName}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Email</span>
                                <strong>{receipt.customerEmail}</strong>
                            </div>

                        </div>

                        <div className="receipt-section">

                            <h3>Hotel Details</h3>

                            <div className="receipt-row">
                                <span>Hotel</span>
                                <strong>{receipt.hotelName}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Location</span>
                                <strong>{receipt.hotelLocation}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Room Number</span>
                                <strong>{receipt.roomNumber}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Room Type</span>
                                <strong>{receipt.roomType}</strong>
                            </div>

                        </div>

                        <div className="receipt-section">

                            <h3>Booking Details</h3>

                            <div className="receipt-row">
                                <span>Check-in</span>
                                <strong>
                                    {new Date(receipt.checkIn).toLocaleDateString("en-IN")}
                                </strong>
                            </div>

                            <div className="receipt-row">
                                <span>Check-out</span>
                                <strong>
                                    {new Date(receipt.checkOut).toLocaleDateString("en-IN")}
                                </strong>
                            </div>

                            <div className="receipt-row">
                                <span>Guests</span>
                                <strong>{receipt.guests}</strong>
                            </div>

                            <div className="receipt-row">
                                <span>Booking Status</span>
                                <strong>{receipt.bookingStatus}</strong>
                            </div>

                        </div>

                        <div className="receipt-actions">

                            <button
                                onClick={downloadReceipt}
                                disabled={downloading}
                                className="download-receipt-btn"
                            >
                                {downloading
                                    ? "Downloading..."
                                    : "⬇ Download PDF Receipt"}
                            </button>

                            <Link
                                to="/my-bookings"
                                className="back-bookings-btn"
                            >
                                View My Bookings
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default PaymentReceipt;