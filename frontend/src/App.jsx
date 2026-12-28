import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

function App() {

  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  )

  const [showAll, setShowAll] = useState(false)

  const [location, setLocation] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("1")

  const [searchApplied, setSearchApplied] = useState(false)

  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactMessage, setContactMessage] = useState("")

  const [contactStatus, setContactStatus] = useState("")

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    setIsLoggedIn(false)

    alert("Logged out successfully!")
  }

  useEffect(() => {

    const fetchHotels = async () => {

      try {

    const response = await fetch(
  "https://stayease-backend-0epo.onrender.com/api/hotels"
)

        if (!response.ok) {
          throw new Error("Failed to fetch hotels")
        }

        const data = await response.json()

        setHotels(data.hotels || [])

      } catch (error) {

        setError(error.message)

      } finally {

        setLoading(false)

      }

    }

    fetchHotels()

  }, [])

  // Search hotels
  const handleSearch = () => {

    if (checkIn && checkOut) {

      if (new Date(checkOut) <= new Date(checkIn)) {
        alert("Check-out date must be after check-in date.")
        return
      }

    }

    if (checkIn && !checkOut) {
      alert("Please select check-out date.")
      return
    }

    if (!checkIn && checkOut) {
      alert("Please select check-in date.")
      return
    }

    setSearchApplied(true)
    setShowAll(true)

    document.getElementById("hotels")?.scrollIntoView({
      behavior: "smooth"
    })

  }

  // Filter hotels by location
  const filteredHotels = hotels.filter((hotel) => {

    if (!searchApplied || !location.trim()) {
      return true
    }

    const searchLocation = location.toLowerCase().trim()

    return (
      hotel.name?.toLowerCase().includes(searchLocation) ||
      hotel.location?.toLowerCase().includes(searchLocation)
    )

  })

  const displayedHotels = showAll
    ? filteredHotels
    : filteredHotels.slice(0, 3)

  // Contact form
  const handleContactSubmit = (e) => {

    e.preventDefault()

    const subject = encodeURIComponent(
      `StayEase Contact - ${contactName}`
    )

    const body = encodeURIComponent(
      `Name: ${contactName}\nEmail: ${contactEmail}\n\nMessage:\n${contactMessage}`
    )

    // Replace this with your actual support email.
    window.location.href =
      `mailto:support@stayease.com?subject=${subject}&body=${body}`

    setContactStatus(
      "Your email application is opening. Please send your message."
    )

    setContactName("")
    setContactEmail("")
    setContactMessage("")

  }

  return (

    <div className="app">

      {/* Navbar */}

      <nav className="navbar">

        <Link to="/" className="logo">
          Stay<span>Ease.</span>
        </Link>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#hotels">Hotels</a>

          <a href="#about">About</a>

          <a href="#contact">Contact</a>

          {isLoggedIn && (
            <Link to="/my-bookings">
              My Bookings
            </Link>
          )}

        </div>

        <div className="nav-buttons">

          {!isLoggedIn ? (

            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="signup-btn">
                Sign Up
              </Link>
            </>

          ) : (

            <button
              className="login-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          )}

        </div>

      </nav>

      {/* Hero Section */}

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            WELCOME TO STAYEASE
          </span>

          <h1>
            Find Your Perfect
            <span> Stay Anywhere.</span>
          </h1>

          <p>
            Discover amazing hotels and enjoy comfortable stays
            at the best prices. Your perfect vacation starts here.
          </p>

          {/* Search Box */}

          <div className="search-box">

            <div className="search-item">

              <label>Location</label>

              <input
                type="text"
                placeholder="Where are you going?"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value)
                  setSearchApplied(false)
                }}
              />

            </div>

            <div className="search-item">

              <label>Check In</label>

              <input
                type="date"
                value={checkIn}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => {
                  setCheckIn(e.target.value)
                  setSearchApplied(false)
                }}
              />

            </div>

            <div className="search-item">

              <label>Check Out</label>

              <input
                type="date"
                value={checkOut}
                min={checkIn || new Date().toISOString().split("T")[0]}
                onChange={(e) => {
                  setCheckOut(e.target.value)
                  setSearchApplied(false)
                }}
              />

            </div>

            <div className="search-item">

              <label>Guests</label>

              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>

            </div>

            <button
              className="search-btn"
              onClick={handleSearch}
            >
              Search
            </button>

          </div>

        </div>

      </section>

      {/* Hotels Section */}

      <section className="hotels-section" id="hotels">

        <div className="section-heading">

          <div>

            <span className="section-tag">
              OUR COLLECTION
            </span>

            <h2>
              {searchApplied ? "Search Results" : "Popular Hotels"}
            </h2>

            <p>
              Explore our handpicked hotels for your next trip.
            </p>

          </div>

          <button
            className="view-btn"
            onClick={() => {

              if (searchApplied) {
                setSearchApplied(false)
                setLocation("")
                setCheckIn("")
                setCheckOut("")
                setGuests("1")
                setShowAll(false)
              } else {
                setShowAll(!showAll)
              }

            }}
          >
            {searchApplied
              ? "Clear Search"
              : showAll
                ? "Show Less ↑"
                : "View All Hotels →"
            }
          </button>

        </div>

        {loading ? (

          <p className="status-message">
            Loading hotels...
          </p>

        ) : error ? (

          <p className="status-message error-message">
            {error}
          </p>

        ) : filteredHotels.length === 0 ? (

          <div className="status-message">

            <h3>No hotels found!</h3>

            <p>
              Try searching with another location.
            </p>

          </div>

        ) : (

          <div className="hotel-grid">

            {displayedHotels.map((hotel) => (

              <div className="hotel-card" key={hotel._id}>

                <div className="hotel-image">

                  <img
                    src={
                      hotel.image ||
                      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
                    }
                    alt={hotel.name}
                  />

                  <span className="rating">
                    ⭐ {hotel.rating || "New"}
                  </span>

                </div>

                <div className="hotel-info">

                  <h3>{hotel.name}</h3>

                  <p>
                    📍 {hotel.location}
                  </p>

                  <div className="hotel-bottom">

                    <h4>
                      ₹{Number(hotel.price).toLocaleString("en-IN")}
                      <span> / night</span>
                    </h4>

                    <Link
                      to={`/hotels/${hotel._id}`}
                      className="view-details-btn"
                    >
                      View Details
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {!loading && !error && !searchApplied && hotels.length > 3 && (

          <p className="hotel-count">
            Showing {displayedHotels.length} of {hotels.length} hotels
          </p>

        )}

      </section>

      {/* About Section */}

      <section className="about-section" id="about">

        <span className="section-tag">
          ABOUT US
        </span>

        <h2>Why Choose StayEase?</h2>

        <p>
          We make hotel booking simple, secure and affordable.
          Find your perfect stay with confidence.
        </p>

        <div className="features">

          <div>
            <h3>🏨</h3>
            <h4>Best Hotels</h4>
            <p>Choose from amazing hotels.</p>
          </div>

          <div>
            <h3>💰</h3>
            <h4>Best Prices</h4>
            <p>Enjoy affordable hotel deals.</p>
          </div>

          <div>
            <h3>🔒</h3>
            <h4>Secure Booking</h4>
            <p>Safe and secure reservations.</p>
          </div>

        </div>

      </section>

      {/* Contact Section */}


<section className="contact-section" id="contact">

  <div className="contact-heading">

    <span className="section-tag">
      GET IN TOUCH
    </span>

    <h2>Let's Connect</h2>

    <p>
      Have questions about your booking?
      We are always here to help you.
    </p>

  </div>

  <div className="contact-container">

    <div className="contact-info">

      <h3>StayEase Support</h3>

      <p>
        Feel free to contact us for any questions,
        booking assistance or support.
      </p>

      <div className="contact-detail">
        <span>📧</span>
        <div>
          <h4>Email</h4>
          <p>support@stayease.com</p>
        </div>
      </div>

      <div className="contact-detail">
        <span>📞</span>
        <div>
          <h4>Phone</h4>
          <p>+91 XXXXX XXXXX</p>
        </div>
      </div>

      <div className="contact-detail">
        <span>📍</span>
        <div>
          <h4>Location</h4>
          <p>India</p>
        </div>
      </div>

      <div className="contact-detail">
        <span>🌐</span>
        <div>
          <h4>Website</h4>
          <p>StayEase Hotel Booking</p>
        </div>
      </div>

    </div>

  </div>

</section>

      {/* Footer */}

      <footer>

        <h2>
          Stay<span>Ease.</span>
        </h2>

        <p>Your journey, our responsibility.</p>

        <div className="footer-links">

          <a href="#home">Home</a>

          <a href="#hotels">Hotels</a>

          <a href="#about">About</a>

          <a href="#contact">Contact</a>

        </div>

        <p>
          © 2026 StayEase. All Rights Reserved.
        </p>

      </footer>

    </div>

  )

}

export default App