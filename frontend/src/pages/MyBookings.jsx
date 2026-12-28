import { useState, useEffect } from 'react'
import './MyBookings.css'

function MyBookings() {

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchBookings = async () => {

    try {

      const token = localStorage.getItem("token")

      const response = await fetch(
        "https://stayease-backend-0epo.onrender.com/api/bookings/my-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch bookings")
      }

      setBookings(data.bookings || [])

    } catch (error) {

      setError(error.message)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const cancelBooking = async (bookingId) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    )

    if (!confirmCancel) return

    try {

      const token = localStorage.getItem("token")

      const response = await fetch(
        `https://stayease-backend-0epo.onrender.com/api/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed")
      }

      alert("Booking cancelled successfully!")

      fetchBookings()

    } catch (error) {

      alert(error.message)

    }

  }

  if (loading) {
    return <div className="my-bookings"><h2>Loading bookings...</h2></div>
  }

  if (error) {
    return <div className="my-bookings"><p>{error}</p></div>
  }

  return (

    <div className="my-bookings">

      <div className="bookings-header">

        <h1>My Bookings</h1>

        <p>Manage and view all your hotel reservations.</p>

      </div>

      {bookings.length === 0 ? (

        <div className="empty-bookings">

          <h2>No Bookings Found</h2>

          <p>You haven't booked any hotels yet.</p>

        </div>

      ) : (

        <div className="bookings-list">

          {bookings.map((booking) => (

            <div className="booking-card" key={booking._id}>

              <div className="booking-info">

                <div>

                  <h2>
                    {booking.hotel?.name || "Hotel"}
                  </h2>

                  <p>
                    📍 {booking.hotel?.location || "Location unavailable"}
                  </p>

                </div>

                <span
                  className={`booking-status ${booking.bookingStatus?.toLowerCase()}`}
                >
                  {booking.bookingStatus}
                </span>

              </div>

              <div className="booking-details">

                <div>
                  <span>Room Type</span>
                  <h4>{booking.room?.roomType || "N/A"}</h4>
                </div>

                <div>
                  <span>Check In</span>
                  <h4>
                    {new Date(booking.checkIn).toLocaleDateString("en-IN")}
                  </h4>
                </div>

                <div>
                  <span>Check Out</span>
                  <h4>
                    {new Date(booking.checkOut).toLocaleDateString("en-IN")}
                  </h4>
                </div>

                <div>
                  <span>Guests</span>
                  <h4>{booking.guests}</h4>
                </div>

                <div>
                  <span>Total Price</span>
                  <h4>
                    ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                  </h4>
                </div>

              </div>

              {booking.bookingStatus !== "Cancelled" && (

                <button
                  className="cancel-booking-btn"
                  onClick={() => cancelBooking(booking._id)}
                >
                  Cancel Booking
                </button>

              )}

            </div>

          ))}

        </div>

      )}

    </div>

  )

}

export default MyBookings