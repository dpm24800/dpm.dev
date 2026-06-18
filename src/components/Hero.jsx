import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import profileImg from "../assets/profile.png";

function Hero() {
  const EMAIL = import.meta.env.VITE_EMAIL;
  const GITHUB = import.meta.env.VITE_GITHUB;
  const LINKEDIN = import.meta.env.VITE_LINKEDIN;

  const skills = [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Machine Learning",
    "Deep Learning",
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-linear-to-br from-violet-700 via-indigo-700 to-blue-700 dark:from-gray-900 dark:via-slate-900 dark:to-black text-white px-6 pt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">

            <p className="text-violet-300 text-lg mb-3 font-medium">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Dipak Pulami Magar
            </h1>

            <TypeAnimation
              sequence={[
                "MERN Stack Learner",
                2000,
                // "Full Stack Developer",
                // 2000,
                "Machine Learning Enthusiast",
                2000,
                "Deep Learning Learner",
                2000,
                "Data Science Enthusiast",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
              wrapper="h2"
              className="text-2xl md:text-3xl font-semibold text-yellow-300 mt-4 min-h-10"
            />

            <p className="mt-8 text-lg text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              ICT student passionate about building modern web applications
              with the MERN Stack and exploring Machine Learning & Deep
              Learning to create intelligent solutions that solve real-world
              problems.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mt-8 justify-center lg:justify-start">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">

              <a
                href="#projects"
                className="px-7 py-3 rounded-xl bg-white text-violet-800 font-semibold shadow-lg hover:scale-105 transition-all duration-300"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-7 py-3 rounded-xl border border-white/50 hover:bg-white hover:text-violet-800 font-semibold transition-all duration-300"
              >
                Contact Me
              </a>

              <a
                href="/resume.pdf"
                download
                className="px-7 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                Download Resume
              </a>

            </div>

            {/* Social Links */}
            {/* <div className="flex gap-6 mt-10 justify-center lg:justify-start text-2xl">

              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="hover:text-yellow-300 hover:scale-125 transition-all duration-300"
              >
                <FaGithub />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="hover:text-yellow-300 hover:scale-125 transition-all duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="hover:text-yellow-300 hover:scale-125 transition-all duration-300"
              >
                <FaEnvelope />
              </a>

            </div> */}

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">

            <div className="relative">

              {/* Glow */}
              <div className="absolute -inset-6 bg-linear-to-r from-violet-500 via-purple-500 to-blue-500 rounded-full blur-3xl opacity-40 animate-pulse"></div>

              {/* Glass Card */}
              <div className="relative p-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

                <img
                  src={profileImg}
                  alt="Dipak Pulami Magar"
                  className="
                    w-72 h-72
                    md:w-105
                    md:h-105
                    object-cover
                    rounded-full
                    border-4 border-white/40
                    shadow-2xl
                    hover:scale-105
                    transition-all
                    duration-500
                  "
                />

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;