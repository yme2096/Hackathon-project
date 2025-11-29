import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  // ⭐ CAPTCHA states
  const [captcha, setCaptcha] = useState("");
  const [enteredCaptcha, setEnteredCaptcha] = useState("");

  const navigate = useNavigate();

  // Generate random captcha
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(code);
  };

  // Auto-generate on load
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select your role before logging in!");
      return;
    }

    // ⭐ CAPTCHA check
    if (enteredCaptcha !== captcha) {
      alert("Incorrect CAPTCHA! Please try again.");
      generateCaptcha();
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));

      if (role === "admin") {
        navigate("/admin-home");
      } else {
        navigate("/student-home");
      }
    } else {
      alert("Invalid credentials or role mismatch. Please try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <h3 className="text-center mb-4 text-primary fw-bold">
          Welcome Back 👋
        </h3>

        <form onSubmit={handleLogin}>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Select Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">-- Choose Role --</option>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* ⭐ CAPTCHA Section */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Captcha Verification</label>
            <div className="d-flex align-items-center mb-2">
              <span
                className="px-3 py-2 fw-bold text-white"
                style={{
                  background: "#0d6efd",
                  borderRadius: "5px",
                  fontSize: "20px",
                  letterSpacing: "3px",
                }}
              >
                {captcha}
              </span>
              <button
                type="button"
                className="btn btn-outline-secondary ms-2"
                onClick={generateCaptcha}
              >
                ↻
              </button>
            </div>

            <input
              type="text"
              className="form-control"
              placeholder="Enter CAPTCHA"
              value={enteredCaptcha}
              onChange={(e) => setEnteredCaptcha(e.target.value)}
              required
            />
          </div>

          {/* Login Button */}
          <button type="submit" className="btn btn-primary w-100 fw-semibold">
            Login
          </button>

          {/* Register Link */}
          <div className="text-center mt-3">
            <p className="mb-1 text-muted">New user?</p>
            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              onClick={() => navigate("/register")}
            >
              Create an Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
