import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Booking.css";

function Booking() {
  const navigate = useNavigate();
  const location = useLocation();
  const movie = location.state || {};

  const [cinema, setCinema] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState([]);

  const theatres = [
    "PVR Cinemas",
    "INOX",
    "Cinepolis",
    "Asian Cinemas",
    "AMB Cinemas"
  ];

  const times = ["10:00 AM", "1:30 PM", "6:00 PM", "9:30 PM"];
  const rows = ["A", "B", "C", "D", "E"];
  const bookedSeats = ["A3", "B5", "C2", "D7", "E4"];

  function toggleSeat(seat) {
    if (bookedSeats.includes(seat)) return;

    setSeats((previous) =>
      previous.includes(seat)
        ? previous.filter((s) => s !== seat)
        : previous.length < 8
          ? [...previous, seat]
          : previous
    );
  }

  function proceed() {
    if (!cinema || !date || !time || seats.length === 0) {
      alert("Please select all booking details.");
      return;
    }

    navigate("/payment", {
      state: {
        movieName: movie.title || movie.movieName || "Movie",
        movieImage: movie.image || movie.movieImage || "",
        cinema,
        date,
        time,
        seats,
        total: seats.length * 250
      }
    });
  }

  return (
    <div className="booking-page">
      <header className="booking-header">
        <h2>🎬 iMOVIES</h2>
        <button onClick={() => navigate("/movies")}>BACK TO MOVIES</button>
      </header>

      <main className="booking-main">
        <div className="booking-title">
          <span>YOUR CINEMA EXPERIENCE</span>
          <h1>Book Your Tickets</h1>
          <p>{movie.title || movie.movieName || "Choose your favourite movie"}</p>
        </div>

        <div className="booking-horizontal">

          <section className="booking-panel">
            <h2>01. Select Cinema</h2>
            <div className="cinema-options">
              {theatres.map((name) => (
                <button
                  key={name}
                  className={cinema === name ? "active" : ""}
                  onClick={() => setCinema(name)}
                >
                  🎥 {name}
                </button>
              ))}
            </div>
          </section>

          <section className="booking-panel">
            <h2>02. Select Date</h2>
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </section>

          <section className="booking-panel">
            <h2>03. Select Show Time</h2>
            <div className="time-options">
              {times.map((item) => (
                <button
                  key={item}
                  className={time === item ? "active" : ""}
                  onClick={() => setTime(item)}
                >
                  🕒 {item}
                </button>
              ))}
            </div>
          </section>

          <section className="booking-panel seat-panel">
            <h2>04. Select Your Seats</h2>
            <div className="screen">SCREEN THIS WAY</div>

            {rows.map((row) => (
              <div className="seat-row" key={row}>
                <strong>{row}</strong>
                {Array.from({ length: 8 }, (_, i) => {
                  const seat = `${row}${i + 1}`;
                  const booked = bookedSeats.includes(seat);
                  const selected = seats.includes(seat);

                  return (
                    <button
                      key={seat}
                      disabled={booked}
                      className={
                        booked ? "booked" :
                        selected ? "selected" : "available"
                      }
                      onClick={() => toggleSeat(seat)}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            ))}

            <div className="seat-legend">
              <span>🟢 Available</span>
              <span>🟡 Selected</span>
              <span>🔴 Booked</span>
            </div>
          </section>

        </div>

        <div className="booking-bottom">
          <div>
            <h3>Booking Summary</h3>
            <p>Cinema: {cinema || "Not selected"}</p>
            <p>Date: {date || "Not selected"}</p>
            <p>Time: {time || "Not selected"}</p>
            <p>Seats: {seats.join(", ") || "Not selected"}</p>
          </div>

          <div className="booking-total">
            <span>Total Amount</span>
            <h2>₹{seats.length * 250}</h2>
            <button onClick={proceed}>PROCEED TO PAYMENT →</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Booking;