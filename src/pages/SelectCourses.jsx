import React, { useState, useEffect } from "react";

export default function SelectCourses() {
  const [availableCourses, setAvailableCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);

  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setAvailableCourses(savedCourses);
  }, []);

  const toggleCourse = (course) => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter((c) => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const handleSubmit = () => {
    localStorage.setItem("selectedCourses", JSON.stringify(selectedCourses));
    alert("Courses saved successfully!");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center px-3"
      style={{
        background: `
          radial-gradient(circle at 20% 20%, rgba(255,100,180,0.45), transparent 60%),
          radial-gradient(circle at 80% 0%, rgba(255,200,80,0.45), transparent 65%),
          radial-gradient(circle at 50% 100%, rgba(120,90,255,0.45), transparent 60%),
          #0f111a
        `,
        backgroundAttachment: "fixed",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          width: "95%",
          maxWidth: "1100px",
          padding: "40px",
          borderRadius: "25px",
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          color: "white",
        }}
      >
        <h2
          className="text-center fw-bold mb-4"
          style={{ fontSize: "32px", color: "#8EF9F3" }}
        >
          Select Your Courses
        </h2>

        {/* COURSE GRID */}
        <div className="row g-4">
          {availableCourses.map((course, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div
                onClick={() => toggleCourse(course)}
                style={{
                  cursor: "pointer",
                  padding: "25px",
                  borderRadius: "15px",
                  textAlign: "center",
                  fontWeight: "600",
                  fontSize: "18px",
                  background: selectedCourses.includes(course)
                    ? "rgba(0, 255, 170, 0.25)"
                    : "rgba(255, 255, 255, 0.1)",
                  border: selectedCourses.includes(course)
                    ? "2px solid #00ffaa"
                    : "2px solid rgba(255,255,255,0.2)",
                  transition: "0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 0 18px rgba(0,255,170,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {course}
                <div style={{ fontSize: "13px", opacity: 0.7, marginTop: "6px" }}>
                  {selectedCourses.includes(course)
                    ? "Selected ✓"
                    : "Click to select"}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <button
          className="mt-4 fw-semibold"
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            fontSize: "18px",
            background: "#4ADE80",
            border: "none",
            color: "black",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.03)";
            e.target.style.boxShadow = "0 0 12px #4ADE80";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "none";
          }}
          onClick={handleSubmit}
        >
          Save Selected Courses
        </button>
      </div>
    </div>
  );
}
