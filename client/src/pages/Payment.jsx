import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const booking = location.state || {};

  const [method, setMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  function handlePayment(e) {
    e.preventDefault();

    if (method === "UPI" && !upiId.trim()) {
      alert("Please enter your UPI ID");
      return;
    }

    if (
      method === "Card" &&
      (!cardNumber.trim() || !expiry.trim() || !cvv.trim())
    ) {
      alert("Please enter all card details");
      return;
    }

    const completedBooking = {
      ...booking,
      paymentMethod: method,
      paymentStatus: "Successful",
      bookingId: Date.now()
    };

    const savedBookings = JSON.parse(
      localStorage.getItem("myBookings") || "[]"
    );

    savedBookings.unshift(completedBooking);

    localStorage.setItem(
      "myBookings",
      JSON.stringify(savedBookings)
    );

    alert("Demo Payment Successful!");

    navigate("/ticket", {
      state: completedBooking
    });
  }

  return (
    <div className="payment-page">
      <div className="payment-container">

        <h1>Secure Payment</h1>
        <p>Complete your movie ticket booking</p>

        <div className="payment-summary">
          <h2>Booking Summary</h2>
          <p>Movie: {booking.movieName || "Movie"}</p>
          <p>Cinema: {booking.cinema || "N/A"}</p>
          <p>Date: {booking.date || "N/A"}</p>
          <p>Time: {booking.time || "N/A"}</p>
          <p>Seats: {booking.seats?.join(", ") || "N/A"}</p>
          <h2>Total Amount: ₹{booking.total || 0}</h2>
        </div>

        <form onSubmit={handlePayment}>

          <h2>Select Payment Method</h2>

          <div className="payment-methods">
            <button
              type="button"
              className={method === "UPI" ? "active" : ""}
              onClick={() => setMethod("UPI")}
            >
              UPI
            </button>

            <button
              type="button"
              className={method === "Card" ? "active" : ""}
              onClick={() => setMethod("Card")}
            >
              Card
            </button>

            <button
              type="button"
              className={method === "Net Banking" ? "active" : ""}
              onClick={() => setMethod("Net Banking")}
            >
              Net Banking
            </button>
          </div>

          {method === "UPI" && (
            <div className="payment-inputs">
              <label>UPI ID</label>
              <input
                type="text"
                placeholder="example@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                required
              />
            </div>
          )}

          {method === "Card" && (
            <div className="payment-inputs">
              <label>Card Number</label>
              <input
                type="text"
                placeholder="Enter card number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                required
              />

              <label>Expiry Date</label>
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
              />

              <label>CVV</label>
              <input
                type="password"
                placeholder="CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                required
              />
            </div>
          )}

          {method === "Net Banking" && (
            <div className="payment-inputs">
              <label>Select Bank</label>
              <select required defaultValue="">
                <option value="" disabled>Select Bank</option>
                <option>SBI</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
              </select>
            </div>
          )}

          <button className="pay-button" type="submit">
            PAY ₹{booking.total || 0}
          </button>

        </form>

      </div>
    </div>
  );
}

export default Payment;