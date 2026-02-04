import React, { useEffect, useState } from "react";
import StudentComponent from "../components/StudentComponent";
import "./Pages.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading students...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="page">
      <h2>Students</h2>

      <div className="grid">
        {students.map((student) => (
          <StudentComponent
            key={student.id}
            name={student.name}
            course="Web Development"
            year="1st Year"
          />
        ))}
      </div>
    </div>
  );
}

export default Students;
