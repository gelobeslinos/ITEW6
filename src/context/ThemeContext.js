import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState("#4f46e5"); // default indigo

  return (
    <ThemeContext.Provider
      value={{ darkMode, setDarkMode, themeColor, setThemeColor }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
