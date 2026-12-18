import { useLocation, useNavigate } from "react-router-dom";
import "./Ticket.css";

function Ticket() {
  const location = useLocation();
  const navigate = useNavigate();
  const ticket = location.state || {};

  return (
    <div className="ticket-page">
      <div className="movie-ticket">
        <div className="ticket-header">
          <h1>🎬 iMovies</h1>
          <span>BOOKING CONFIRMED</span>
        </div>

        {ticket.movieImage && (
          <img
            className="ticket-poster"
            src={ticket.movieImage}
            alt={ticket.movieName}
          />
        )}

        <div className="ticket-details">
          <h2>{ticket.movieName || "Movie Name"}</h2>
          <p>🎥 {ticket.cinema || "Cinema"}</p>

          <div className="ticket-info">
            <div>
              <small>DATE</small>
              <h3>{ticket.date || "N/A"}</h3>
            </div>
            <div>
              <small>SHOW TIME</small>
              <h3>{ticket.time || "N/A"}</h3>
            </div>
            <div>
              <small>SEATS</small>
              <h3>{ticket.seats?.join(", ") || "N/A"}</h3>
            </div>
            <div>
              <small>PAYMENT</small>
              <h3>{ticket.paymentMethod || "N/A"}</h3>
            </div>
          </div>

          <div className="ticket-total">
            <span>TOTAL AMOUNT</span>
            <h2>₹{ticket.total || 0}</h2>
          </div>

          <h3 className="confirmed">✓ PAYMENT SUCCESSFUL</h3>
          <p className="thanks">Thank you for booking with iMovies!</p>
        </div>

        <div className="ticket-buttons">
          <button onClick={() => window.print()}>
            Print Ticket
          </button>
          <button onClick={() => navigate("/movies")}>
            Back to Movies
          </button>
        </div>
      </div>
    </div>
  );
}

export default Ticket;