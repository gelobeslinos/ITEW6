import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";
import "./Student.css";

function StudentComponent({ name, course, year }) {
  const [showInfo, setShowInfo] = useState(false);
  const { themeColor } = useContext(ThemeContext);

  return (
    <motion.div
      className="student-card"
      style={{ "--accent": themeColor }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
    >
      <h3>{name}</h3>

      {showInfo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p><strong>Course:</strong> {course}</p>
          <p><strong>Year:</strong> {year}</p>
        </motion.div>
      )}

      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? "Hide Details" : "View Details"}
      </button>
    </motion.div>
  );
}

export default StudentComponent;
