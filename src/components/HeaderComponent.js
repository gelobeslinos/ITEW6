import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import "./Header.css";

function HeaderComponent({ title }) {
  const { darkMode, setDarkMode, themeColor, setThemeColor } =
    useContext(ThemeContext);

  return (
    <header
      className={`header ${darkMode ? "dark" : ""}`}
      style={{ "--accent": themeColor }}
    >
      <h1>{title}</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
      </nav>

      <div className="controls">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        <select onChange={(e) => setThemeColor(e.target.value)}>
          <option value="#4f46e5">Indigo</option>
          <option value="#16a34a">Green</option>
          <option value="#dc2626">Red</option>
          <option value="#0ea5e9">Blue</option>
        </select>
      </div>
    </header>
  );
}

export default HeaderComponent;
