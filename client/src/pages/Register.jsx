import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleRegister(e) {
    e.preventDefault();

    if (name.trim().length < 3) {
      alert("Please enter a valid name!");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number!");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("imoviesUser") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === email.trim().toLowerCase()
    ) {
      alert("This email is already registered. Please Sign In.");
      navigate("/login");
      return;
    }

    const user = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone,
      password
    };

    localStorage.setItem(
      "imoviesUser",
      JSON.stringify(user)
    );

    alert("Registration Successful! Please Sign In.");

    navigate("/login");
  }

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={handleRegister}>

        <h1>🎬 iMovies</h1>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          maxLength="10"
          required
        />

        <input
          type="password"
          placeholder="Password (Minimum 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength="6"
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">
          Register
        </button>

        <p>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>
            Login
          </span>
        </p>

      </form>
    </div>
  );
}

export default Register;