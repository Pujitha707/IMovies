import { useState } from "react";
import { useNavigate } from "react-router-dom";

const movies = [
  {
    id: 1,
    name: "Pushpa 2: The Rule",
    language: "Telugu",
    genre: "Action",
    rating: "8.5",
    image: "https://www.cinestar.de/media/cache/web_l/media/filmbilder/p/pushpa-the-rule-part-2/pushpa-the-rule-part-2-68404a85d03e1a42a5c083e3225ee503_poster.jpg"
  },
  {
    id: 2,
    name: "Kalki 2898 AD",
    language: "Telugu",
    genre: "Sci-Fi",
    rating: "8.2",
    image: "https://www.impawards.com/intl/india/2024/posters/kalki_2898_ad.jpg"
  },
  {
    id: 3,
    name: "Avengers: Doomsday",
    language: "English",
    genre: "Action",
    rating: "Upcoming",
    image: "https://lumiere-a.akamaihd.net/v1/images/g_movies_avengersdoomsday_final_poster_53e86aac.jpeg"
  },
  {
    id: 4,
    name: "Spider-Man: Brand New Day",
    language: "English",
    genre: "Action",
    rating: "Upcoming",
    image: "https://mail.impawards.com/2026/posters/spiderman_brand_new_day.jpg"
  },
  {
    id: 5,
    name: "The Conjuring",
    language: "English",
    genre: "Horror",
    rating: "7.5",
    image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
  },
  {
    id: 6,
    name: "Devara",
    language: "Telugu",
    genre: "Action",
    rating: "7.5",
    image: "https://m.media-amazon.com/images/M/MV5BZWEwNmYwYTAtMmQxYS00ZTgwLWE0NmUtNGIwZDEyZmYwN2EwXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 7,
    name: "They Call Him OG",
    language: "Telugu",
    genre: "Action",
    rating: "8.5",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f2f69b234950063.68cd3044b157e.jpg"
  },
  {
    id: 8,
    name: "Gabbar Singh",
    language: "Telugu",
    genre: "Drama",
    rating: "8.0",
    image: "https://media-cache.cinematerial.com/p/500x/zwsyco1b/gabbar-singh-indian-movie-poster.jpg?v=1456617378"
  },
  {
    id: 9,
    name: "Train to Busan",
    language: "Korean",
    genre: "Horror",
    rating: "7.6",
    image: "https://image.tmdb.org/t/p/w500/vNVFt6dtcqnI7hqa6LFBUibuFiw.jpg"
  },
  {
    id: 10,
    name: "My Daughter Is a Zombie",
    language: "Korean",
    genre: "Comedy",
    rating: "7.8",
    image: "https://www.impawards.com/intl/south_korea/2025/posters/my_daughter_is_a_zombie.jpg"
  }
];

function Movies() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    navigate("/");
  }

  const categories = [
    "All", "Action", "Sci-Fi", "Drama", "Horror", "Comedy"
  ];

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || movie.genre === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="movies-page">

      <nav className="top-navbar">
        <h2 onClick={() => navigate("/")}>🎬 iMovies</h2>

        <div className="nav-buttons">

          <button onClick={() => navigate("/")}>
            Home
          </button>

          <button onClick={() => navigate("/my-bookings")}>
            My Bookings
          </button>

          {isLoggedIn ? (
            <button onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <button onClick={() => navigate("/register")}>
                Register
              </button>

              <button onClick={() => navigate("/login")}>
                Sign In
              </button>
            </>
          )}

        </div>
      </nav>

      <section className="movies-hero">
        <p className="movies-tag">YOUR NEXT CINEMA EXPERIENCE</p>
        <h1>Find your next <span>favorite.</span></h1>
        <p>Discover amazing movies and book your perfect seats.</p>
      </section>

      <section className="movie-discovery">

        <div className="movie-toolbar">

          <input
            type="text"
            placeholder="🔍 Search your favorite movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="category-buttons">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active-category" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        <div className="movie-heading">
          <div>
            <p>NOW SHOWING</p>
            <h2>Explore Movies</h2>
          </div>

          <span>{filteredMovies.length} Movies</span>
        </div>

        <div className="movie-list">

          {filteredMovies.map((movie) => (
            <div className="movie-card" key={movie.id}>

              <div className="movie-poster">
                <img
                  src={movie.image}
                  alt={movie.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add(
                      "poster-fallback"
                    );
                  }}
                />

                <span className="movie-rating">
                  {movie.rating === "Upcoming"
                    ? "🆕 Upcoming"
                    : `⭐ ${movie.rating}`}
                </span>
              </div>

              <div className="movie-info">

                <h3>{movie.name}</h3>
                <p>{movie.language} • {movie.genre}</p>

                <button
                  className="book-button"
                  onClick={() =>
                    navigate("/booking", {
                      state: {
                        movieName: movie.name,
                        movieImage: movie.image
                      }
                    })
                  }
                >
                  Book Tickets →
                </button>

              </div>

            </div>
          ))}

        </div>

        {filteredMovies.length === 0 && (
          <p className="no-movies">
            No movies found. Try another search.
          </p>
        )}

      </section>

      <footer className="movies-footer">
        <h2>🎬 iMovies</h2>
        <p>Your stories. Your cinema. Your memories.</p>
        <p>© 2026 iMovies. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Movies;