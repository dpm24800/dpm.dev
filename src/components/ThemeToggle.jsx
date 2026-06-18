import { useEffect, useState } from "react";

import lightIcon from "../assets/light.svg";
import darkIcon from "../assets/dark.svg";

export default function ThemeToggle() {
  // Default light theme
  // const [darkMode, setDarkMode] = useState(
  //   () => localStorage.getItem("theme") === "dark"
  // );

  // Default dark-theme
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      return savedTheme === "dark";
    }

    return true; // default = dark
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:scale-110 transition-transform flex items-center justify-center"
      aria-label="Toggle Theme"
    >
      <img 
        src={darkMode ? lightIcon : darkIcon} 
        alt={darkMode ? "Light Icon" : "Dark Icon"} 
        className="w-5 h-5" 
      />
    </button>
  );
}