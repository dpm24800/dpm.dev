import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle() {
    const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
);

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
        className="fixed top-5 right-5 z-9999 p-3 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg"
    >
    {darkMode ? <FaSun /> : <FaMoon />} </button>
    );
}

export default ThemeToggle;