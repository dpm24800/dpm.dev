import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import profileImg from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 text-white pt-20 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div className="text-center lg:text-left">

            <p className="text-lg text-violet-200 mb-2">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Dipak Pulami Magar
            </h1>

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "MERN Stack Developer",
                2000,
                "Machine Learning Enthusiast",
                2000,
                "Deep Learning Learner",
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-2xl md:text-3xl font-semibold text-yellow-300"
            />

            <p className="mt-6 text-lg text-gray-200 leading-relaxed max-w-xl mx-auto lg:mx-0">
              ICT student passionate about building full-stack web
              applications and exploring Machine Learning, Deep Learning,
              and Data Science. Currently strengthening my MERN stack
              skills while developing intelligent software solutions.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mt-8 justify-center lg:justify-start">

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                React
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                Node.js
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                Express
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                MongoDB
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                Machine Learning
              </span>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">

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
            <div className="flex gap-6 mt-10 text-2xl justify-center lg:justify-start">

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

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="relative">

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-blue-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>

              {/* Profile Image */}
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