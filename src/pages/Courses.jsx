import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Courses = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    const storedSubjects = JSON.parse(localStorage.getItem("subjects")) || [];
    setSubjects(storedSubjects);
  }, []);

  const toggleSelect = (subject) => {
    if (selected.includes(subject)) {
      setSelected(selected.filter((s) => s !== subject));
    } else {
      setSelected([...selected, subject]);
    }
  };

  const handleGenerateTimetable = () => {
    localStorage.setItem("selectedCourses", JSON.stringify(selected));
    navigate("/timetable");
  };

  const handleBack = () => navigate("/student-home");

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{
        background: `
        radial-gradient(at 10% 20%, rgba(255,140,210,0.4), transparent 60%),
        radial-gradient(at 90% 10%, rgba(120,200,255,0.4), transparent 60%),
        radial-gradient(at 50% 80%, rgba(255,220,120,0.4), transparent 60%),
        #f2f2f7
      `,
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        className="p-5 shadow-lg"
        style={{
          width: "95%",
          maxWidth: "1100px",
          borderRadius: "25px",
          background: "rgba(255, 255, 255, 0.60)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <h2 className="text-center fw-bold mb-4" style={{ color: "#1a73e8" }}>
          Select Your Courses
        </h2>

        {/* Course Cards */}
        {subjects.length === 0 ? (
          <p className="text-muted text-center">
            No courses available yet. Please contact your admin.
          </p>
        ) : (
          <div className="row g-4 px-2">
            {subjects.map((subject, index) => (
              <div className="col-md-4" key={index}>
                <div
                  className="p-4 shadow-sm text-center"
                  style={{
                    cursor: "pointer",
                    borderRadius: "16px",
                    background: selected.includes(subject)
                      ? "rgba(76, 175, 80, 0.15)"
                      : "rgba(255,255,255,0.6)",
                    border: selected.includes(subject)
                      ? "2px solid #4caf50"
                      : "2px solid #d1d1d1",
                    transition: "0.3s",
                    transform: selected.includes(subject)
                      ? "scale(1.05)"
                      : "scale(1)",
                  }}
                  onClick={() => toggleSelect(subject)}
                >
                  <h5 className="fw-bold">{subject}</h5>
                  <p className="text-muted mb-0">
                    {selected.includes(subject)
                      ? "Selected ✓"
                      : "Click to select"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="text-center mt-5">
          <button
            className="btn btn-success btn-lg px-4 fw-semibold shadow-sm"
            onClick={handleGenerateTimetable}
            disabled={selected.length === 0}
            style={{ borderRadius: "12px" }}
          >
            Generate Timetable
          </button>

          <button
            className="btn btn-outline-dark btn-lg ms-3 px-4"
            style={{ borderRadius: "12px" }}
            onClick={handleBack}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
