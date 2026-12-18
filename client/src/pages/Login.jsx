import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    let savedUser = null;

    try {
      savedUser = JSON.parse(
        localStorage.getItem("imoviesUser") || "null"
      );
    } catch (error) {
      savedUser = null;
    }

    console.log("Saved User:", savedUser);

    if (!savedUser) {
      alert("No account found. Please Register First.");
      navigate("/register");
      return;
    }

    const enteredEmail = email.trim().toLowerCase();
    const savedEmail = (savedUser.email || "").trim().toLowerCase();

    if (
      savedEmail === enteredEmail &&
      savedUser.password === password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loggedInUser", savedEmail);

      alert("Login Successful! Welcome to iMovies.");

      navigate("/movies");
    } else {
      alert("Invalid Email or Password. Please check your details.");
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleLogin}>
        <h1>🎬 iMovies</h1>
        <h2>Sign In</h2>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Sign In</button>

        <p>
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;