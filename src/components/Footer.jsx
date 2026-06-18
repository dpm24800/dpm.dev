import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  const EMAIL = import.meta.env.VITE_EMAIL;
  const GITHUB = import.meta.env.VITE_GITHUB;
  const LINKEDIN = import.meta.env.VITE_LINKEDIN;

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Dipak.dev
            </h2>

            <p className="mt-3 text-gray-400 leading-relaxed">
              Full Stack Developer (MERN) and Machine Learning Enthusiast
              focused on building real-world applications and AI solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect With Me
            </h3>

            <div className="flex flex-col gap-3">

              <a
                href={GITHUB}
                target="_blank"
                className="flex items-center gap-2 hover:text-white"
              >
                <FaGithub /> GitHub
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                className="flex items-center gap-2 hover:text-white"
              >
                <FaLinkedin /> LinkedIn
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <FaEnvelope /> Email
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-3">

          <p>
            © {new Date().getFullYear()} Dipak Pulami Magar. All rights reserved.
          </p>

          <p>
            Built with React + Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;