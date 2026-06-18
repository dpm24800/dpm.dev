import { useState } from "react";
import ThemeToggle from "./ThemeToggle1";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav 
    // className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50"
    className="fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-900 dark:text-white shadow-md border-b border-gray-200 dark:border-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#"
          className="text-3xl md:text-4xl font-bold text-violet-600 dark:text-violet-400"
        >
          DPM.dev
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-violet-600 dark:hover:text-violet-400 transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-violet-600 dark:hover:text-violet-400 transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-violet-600 dark:hover:text-violet-400 transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-violet-600 dark:hover:text-violet-400 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-gray-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg border-t border-gray-200 dark:border-gray-800">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium">
            <li>
              <a href="#" 
              onClick={() => setMenuOpen(false)}
              className="hover:text-violet-600 dark:hover:text-violet-400 transition"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="hover:text-violet-600 dark:hover:text-violet-400 transition"
              >
                About
              </a>
            </li>

            <li>
              <a 
                href="#skills" 
                onClick={() => setMenuOpen(false)}
                className="hover:text-violet-600 dark:hover:text-violet-400 transition"
              >
                Skills
              </a>
            </li>

            <li>
              <a 
                href="#projects" 
                onClick={() => setMenuOpen(false)}
                className="hover:text-violet-600 dark:hover:text-violet-400 transition"
              >
                Projects
              </a>
            </li>

            <li>
              <a 
                href="#contact" 
                onClick={() => setMenuOpen(false)}
                className="hover:text-violet-600 dark:hover:text-violet-400 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;