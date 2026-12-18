import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyBookings.css";

function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    try {
      const savedBookings = JSON.parse(
        localStorage.getItem("myBookings") || "[]"
      );

      if (Array.isArray(savedBookings)) {
        setBookings(savedBookings);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Error loading bookings:", error);
      setBookings([]);
    }
  }, []);

  function removeBooking(index) {
    const updatedBookings = bookings.filter(
      (_, i) => i !== index
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      "myBookings",
      JSON.stringify(updatedBookings)
    );
  }

  return (
    <div className="mybookings-page">

      <nav className="mybookings-nav">
        <h2>🎬 iMOVIES</h2>
        <button onClick={() => navigate("/")}>
          HOME
        </button>
      </nav>

      <main className="mybookings-container">

        <div className="mybookings-heading">
          <p>YOUR CINEMA JOURNEY</p>
          <h1>My Bookings</h1>
          <span>All your movie tickets in one place.</span>
        </div>

        {bookings.length === 0 ? (

          <div className="empty-bookings">
            <div>🎟️</div>
            <h2>No Bookings Yet!</h2>
            <p>
              Your booked movie tickets will appear here.
            </p>
            <button onClick={() => navigate("/movies")}>
              EXPLORE MOVIES
            </button>
          </div>

        ) : (

          <div className="booking-list">

            {bookings.map((booking, index) => (

              <div
                className="mybooking-card"
                key={booking.bookingId || index}
              >

                {booking.movieImage && (
                  <img
                    src={booking.movieImage}
                    alt={booking.movieName || "Movie"}
                  />
                )}

                <div className="mybooking-info">

                  <h2>
                    {booking.movieName || "Movie"}
                  </h2>

                  <p>🎬 {booking.cinema || "N/A"}</p>
                  <p>📅 {booking.date || "N/A"}</p>
                  <p>🕒 {booking.time || "N/A"}</p>

                  <p>
                    💺 {
                      Array.isArray(booking.seats)
                        ? booking.seats.join(", ")
                        : "N/A"
                    }
                  </p>

                  <h3>₹{booking.total || 0}</h3>

                  <span className="booking-status">
                    ✓ {booking.paymentStatus || "Booked"}
                  </span>

                </div>

                <button
                  className="cancel-booking"
                  onClick={() => removeBooking(index)}
                >
                  REMOVE
                </button>

              </div>

            ))}

          </div>

        )}

      </main>
    </div>
  );
}

export default MyBookings;