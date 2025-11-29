import React from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiBookOpen, FiCalendar } from "react-icons/fi";

function StudentHome() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: `
          radial-gradient(at 15% 20%, rgba(255, 79, 150, 0.55), transparent 60%),
          radial-gradient(at 85% 15%, rgba(255, 200, 75, 0.55), transparent 60%),
          radial-gradient(at 50% 80%, rgba(121, 90, 255, 0.55), transparent 60%),
          radial-gradient(at 10% 90%, rgba(75, 255, 209, 0.45), transparent 60%),
          radial-gradient(at 90% 85%, rgba(255, 129, 49, 0.45), transparent 60%),
          #1A1A1E
        `,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        className="p-5 shadow-lg"
        style={{
          width: "90%",
          maxWidth: "900px",
          borderRadius: "28px",
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(22px)",
          border: "1px solid rgba(255, 255, 255, 0.20)",
          boxShadow: "0 15px 40px rgba(0,0,0,0.40)",
        }}
      >
        {/* Header + Logout */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-white">Student Dashboard</h2>
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger d-flex align-items-center gap-2 fw-semibold"
            style={{ borderRadius: "10px" }}
          >
            <FiLogOut size={18} /> Logout
          </button>
        </div>

        {/* Profile Section */}
        <div className="text-center mb-4">
          <div
            className="rounded-circle shadow-sm mx-auto d-flex align-items-center justify-content-center"
            style={{
              width: "120px",
              height: "120px",
              background: "white",
              border: "2px solid #9B5BFF",
              overflow: "hidden",
            }}
          >
            {user.photo ? (
              <img
                src={user.photo}
                alt="profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <span className="fw-bold text-dark">No Photo</span>
            )}
          </div>

          <h4 className="mt-3 fw-bold text-white">
            Welcome, {user.username}
          </h4>
          <small className="text-light opacity-75">
            Manage your courses and timetable with ease
          </small>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-4 mt-4">
          <button
            className="py-3 px-4 fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{
              width: "50%",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #FFC46B, #FF9A3D)",
              color: "black",
              transition: "0.3s",
            }}
            onClick={() => navigate("/courses")}
          >
            <FiBookOpen size={20} /> View & Select Courses
          </button>

          <button
            className="py-3 px-4 fw-semibold d-flex align-items-center justify-content-center gap-2"
            style={{
              width: "50%",
              borderRadius: "12px",
              border: "2px solid rgba(255, 255, 255, 0.35)",
              background: "rgba(255,255,255,0.10)",
              color: "white",
              transition: "0.3s",
            }}
            onClick={() => navigate("/timetable")}
          >
            <FiCalendar size={20} /> Generate Timetable
          </button>
        </div>

        <footer className="text-center mt-4 text-light opacity-75 small">
          © 2025 Student Scheduler • Mesh Gradient UI • Instagram Style
        </footer>
      </div>
    </div>
  );
}

export default StudentHome;
