import React, { useContext, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeContext } from "./context/ThemeContext";

import HeaderComponent from "./components/HeaderComponent";
import Home from "./pages/Home";
import Students from "./pages/Students";

function App() {
  const { darkMode } = useContext(ThemeContext);

  // Add/remove class on body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <Router>
      <HeaderComponent title="Student Info App" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
      </Routes>
    </Router>
  );
}

export default App;
