import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Timetable() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("selectedCourses")) || [];
    const storedUser =
      JSON.parse(localStorage.getItem("loggedInUser")) || {};

    setCourses(storedCourses);
    setUsername(storedUser.username || "Student");
  }, []);

  const timeSlots = [
    "9:00 - 10:00 AM",
    "10:15 - 11:15 AM",
    "11:30 - 12:30 PM",
    "1:30 - 2:30 PM",
    "2:45 - 3:45 PM",
  ];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  // Generate clean shuffled schedule
  const generateSchedule = () => {
    const schedule = {};
    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    for (let day of days) {
      const shuffled = shuffle(courses);
      schedule[day] = timeSlots.map(
        (_, i) => shuffled[i % shuffled.length]
      );
    }
    return schedule;
  };

  const schedule = generateSchedule();

  if (courses.length === 0) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center text-center">
        <div>
          <h3 className="text-dark">No courses selected!</h3>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-start py-5"
      style={{
        background: `
          linear-gradient(135deg, #f7f7f8 0%, #f1f2f6 50%, #e9ebf0 100%)
        `,
        fontFamily: "SF Pro Display, Poppins, sans-serif",
      }}
    >
      <style>{`
        .vision-card {
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(35px) saturate(180%);
          border-radius: 32px;
          padding: 45px;
          width: 95%;
          max-width: 1100px;
          box-shadow: 
            0px 15px 40px rgba(0,0,0,0.04),
            inset 0px 0px 0.5px rgba(255,255,255,0.4);
          animation: fadeIn 0.8s ease;
        }

        table {
          border-collapse: separate;
          border-spacing: 0 14px;
        }

        td, th {
          padding: 18px 22px;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(18px);
          border-radius: 14px;
          font-size: 0.95rem;
          color: #333;
        }

        th {
          font-weight: 700;
          color: #1c1c1e;
          background: rgba(255,255,255,0.9);
        }

        .day-cell {
          font-weight: 600;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .btn-vision {
          border-radius: 12px;
          padding: 12px 26px;
          font-weight: 600;
          border: 1px solid #d0d0d2;
          background: white;
          transition: 0.25s;
        }

        .btn-vision:hover {
          background: #e4e4e7;
        }
      `}</style>

      <div className="vision-card">
        <div className="text-center mb-4">
          <h1 className="fw-bold" style={{ color: "#1b1b1d" }}>
            Your Weekly Timetable
          </h1>
          <p className="mt-2 fs-5" style={{ color: "#4a4a4c" }}>
            Prepared for <strong>{username}</strong>
          </p>
        </div>

        <div className="table-responsive">
          <table className="w-100">
            <thead>
              <tr>
                <th>Day / Time</th>
                {timeSlots.map((slot, i) => (
                  <th key={i}>{slot}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {days.map((day, i) => (
                <tr key={i}>
                  <td className="day-cell">{day}</td>

                  {schedule[day].map((subject, j) => (
                    <td key={j} style={{ fontWeight: 500 }}>
                      {subject}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-5">
          <button
            className="btn-vision"
            onClick={() => navigate("/courses")}
          >
            Back to Courses
          </button>
        </div>
      </div>
    </div>
  );
}
