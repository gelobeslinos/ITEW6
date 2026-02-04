import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

function Home() {
  const studentInfo = {
    name: "Angelo Miguel A. Besliños",
    section: "4IT-E",
    course: "ITEW 6 - Web Development Frameworks",
    prof: "Dr. Luvim M. Eusebio",
  };

  const sampleStudents = [
    {
      initials: "JD",
      name: "Jane Doe",
      course: "BSCS",
      year: "Y2",
    },
    {
      initials: "JS",
      name: "Michael Jordan",
      course: "BSIT",
      year: "Y3",
    },
  ];

  // Handlers that show alert popups
  const handleLearnMore = () => {
    alert("Opening Learn More...");
  };

  const handleDetails = (studentName) => {
    alert(`Open details for ${studentName}`);
  };

  const handleProfile = (studentName) => {
    alert(`Open profile for ${studentName}`);
  };

  return (
    <div className="page home-wrapper">
      <div className="home-content">
        <div className="welcome-section">
          <h2>Dangal Greetings👋</h2>
          <p className="subtext">
            Browse students, view details, and fetch live sample data from a
            public API.
          </p>

          <div className="personal-info">
            <p>
              <strong>Name:</strong> {studentInfo.name}
            </p>
            <p>
              <strong>Section:</strong> {studentInfo.section}
            </p>
            <p>
              <strong>Course:</strong> {studentInfo.course}
            </p>
            <p>
              <strong>Prof:</strong> {studentInfo.prof}
            </p>
          </div>

          <div className="buttons">
            <Link to="/students">
              <button className="primary-btn">View Students</button>
            </Link>
            <button className="secondary-btn" onClick={handleLearnMore}>
              Learn More
            </button>
          </div>
        </div>

        <div className="student-cards-preview">
          {sampleStudents.map((s) => (
            <div key={s.name} className="student-card-preview">
              <div className="student-initials">{s.initials}</div>
              <div className="student-info">
                <div className="student-name">{s.name}</div>
                <div className="student-course">{s.course}</div>
              </div>
              <div className="student-year">{s.year}</div>
              <div className="student-actions">
                <button onClick={() => handleDetails(s.name)}>Details</button>
                <button onClick={() => handleProfile(s.name)}>Profile</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <h4>Web Development & Frameworks</h4>
          <p>Learn modern web development concepts including frontend frameworks like React and Vue,
      essential for ITEW6 course mastery.</p>
        </div>
        <div className="feature-card">
          <h4>Reusable Components</h4>
          <p>Explore how React and Vue use reusable components to build scalable, maintainable UIs.
      This app demonstrates these principles in action.</p>
        </div>
        <div className="feature-card">
          <h4>Client Routing</h4>
          <p> Understand client-side routing with React Router and Vue Router to create
      dynamic single-page applications.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
