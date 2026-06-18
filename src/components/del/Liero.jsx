import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profileImg from "../assets/profile.jpg";

function Hero() {
  const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Machine Learning Enthusiast",
    "Deep Learning Learner",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 text-white px-6 pt-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">

          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">

            <p className="text-lg text-gray-200 mb-3">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              Dipak Pulami Magar
            </h1>

            <div className="h-12 mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-yellow-300">
                {roles[roleIndex]}
                <span className="animate-pulse"> |</span>
              </h2>
            </div>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                React
              </span>

              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                Node.js
              </span>

              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                MongoDB
              </span>

              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                Machine Learning
              </span>

              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                Deep Learning
              </span>
            </div>

            <p className="max-w-2xl text-gray-200 text-lg leading-relaxed mb-8 mx-auto lg:mx-0">
              I build full-stack web applications using React,
              Node.js, Express, and MongoDB while actively
              exploring Machine Learning, Deep Learning, and
              Data Science to create intelligent software
              solutions that solve real-world problems.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">

              <a
                href="#projects"
                className="bg-white text-violet-700 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition duration-300"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-violet-700 transition duration-300"
              >
                Contact Me
              </a>

            </div>

            {/* Social Links */}
            <div className="flex gap-6 text-2xl justify-center lg:justify-start">

              <a
                href="https://github.com/dpm24800"
                target="_blank"
                rel="noreferrer"
                className="hover:scale-110 transition"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:your@email.com"
                className="hover:scale-110 transition"
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center">

            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-blue-400 rounded-full blur-3xl opacity-40 animate-pulse"></div>

              {/* Image */}
              <img
                src={profileImg}
                alt="Dipak Pulami Magar"
                className="relative z-10 w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-white shadow-2xl hover:scale-105 transition duration-500"
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;