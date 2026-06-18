import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profileImg from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-violet-600 to-blue-600 text-white px-6">

      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">

        {/* LEFT SIDE */}
        <div className="text-center md:text-left">

          <p className="text-lg mb-2 opacity-90">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Dipak Pulami Magar
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold mb-6 text-gray-100">
            Full Stack Developer (MERN) & Machine Learning Enthusiast
          </h2>

          <p className="max-w-xl text-gray-100 mb-8 leading-relaxed">
            I build full-stack web applications using React, Node.js,
            Express, and MongoDB while actively learning Machine Learning,
            Deep Learning, and Data Science to create intelligent,
            data-driven solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">

            <a
              href="#projects"
              className="bg-white text-violet-700 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-violet-700 transition"
            >
              Contact Me
            </a>

          </div>

          {/* Social Links */}
          <div className="flex gap-5 mt-8 justify-center md:justify-start text-2xl">

            <a
              href="https://github.com/dpm24800"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="hover:scale-110 transition" />
            </a>

            <a
              href="https://www.linkedin.com/in/dpm24800/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="hover:scale-110 transition" />
            </a>

            <a href="mailto:dpm.it24800@gmail.com">
              <FaEnvelope className="hover:scale-110 transition" />
            </a>

          </div>

        </div>

        {/* RIGHT SIDE */}
        {/* <div className="flex justify-center">

          <img
            src={profileImg}
            alt="Developer"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-8 border-white shadow-2xl"
          />

        </div> */}

        <div className="flex justify-center relative">

        {/* Glow background ring */}
        <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>

        {/* Main image container */}
        <div className="relative z-10">

          <img
            src={profileImg}
            alt="Profile"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-white shadow-2xl
                      hover:scale-105 transition duration-500"
          />

        </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;