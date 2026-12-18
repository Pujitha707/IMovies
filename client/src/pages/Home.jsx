import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInUser");

    alert("Logged out successfully!");
    navigate("/");
  }

  return (
    <div className="home-page">

      <nav className="home-navbar">
        <h2>🎬 iMovies</h2>

        <div className="home-links">

          <span onClick={() => navigate("/")}>
            Home
          </span>

          <span onClick={() => navigate("/movies")}>
            Movies
          </span>

          <span onClick={() => navigate("/movies")}>
            Book Tickets
          </span>

          <span onClick={() => navigate("/login")}>
            My Bookings
          </span>

          <button onClick={() => navigate("/register")}>
            Register
          </button>

          {isLoggedIn ? (
            <button onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button onClick={() => navigate("/login")}>
              Sign In
            </button>
          )}

        </div>
      </nav>

      <section className="hero-section">

        <div className="hero-content">

          <p className="hero-tag">
            ✦ YOUR CINEMA EXPERIENCE
          </p>

          <h1>
            Stories that stay
            <br />
            with <span>you.</span>
          </h1>

          <p className="hero-description">
            Find your next favorite film. Book your seats.
            Make it a night to remember.
          </p>

          <div className="hero-buttons">

            <button onClick={() => navigate("/movies")}>
              Explore Movies →
            </button>

            <button
              className="secondary-button"
              onClick={() => navigate("/movies")}
            >
              Book Tickets ↗
            </button>

          </div>

          <p className="hero-rating">
            ⭐⭐⭐⭐⭐ Loved by movie fans everywhere
          </p>

        </div>

      </section>

    </div>
  );
}

export default Home;