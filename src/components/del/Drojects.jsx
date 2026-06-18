import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "DigitDecoder (Deep Learning)",
      description:
        "A CNN-based handwritten digit recognizer using PyTorch and Streamlit. Users can draw or upload images and get real-time predictions.",
      tech: ["Python", "PyTorch", "Streamlit", "CNN"],
      github: "#",
      live: "#",
    },
    {
      title: "Employee Burnout AI Predictor",
      description:
        "Machine learning system that predicts employee burnout levels using work and lifestyle data with a Flask + Streamlit deployment.",
      tech: ["Python", "Scikit-learn", "XGBoost", "Flask"],
      github: "#",
      live: "#",
    },
    {
      title: "Student Performance Predictor",
      description:
        "Predicts student math scores using ML models with full EDA, feature engineering, and model tuning pipeline.",
      tech: ["Python", "Pandas", "Scikit-learn"],
      github: "#",
      live: "#",
    },
    {
      title: "OpenVision OCR",
      description:
        "OCR web app with region-based text extraction, translation, and downloadable results using Streamlit and EasyOCR.",
      tech: ["Python", "Streamlit", "EasyOCR"],
      github: "#",
      live: "#",
    },
    {
      title: "Top Jobs Scraper",
      description:
        "Automated web scraping pipeline that collects job listings, cleans data, and exports structured CSV files.",
      tech: ["Python", "Selenium", "Pandas"],
      github: "#",
      live: "#",
    },
    {
      title: "Project Scaffolder CLI",
      description:
        "CLI tool that generates project folder structures from templates for faster development setup.",
      tech: ["Python", "Click", "CLI Tool"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <section id="projects" className="min-h-screen bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Featured Projects
        </h2>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-14">
          A collection of Machine Learning, Deep Learning, and automation
          projects built to solve real-world problems and strengthen my
          practical skills.
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-50 rounded-xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Title */}
              <h3 className="text-xl font-bold text-violet-600 mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-violet-100 text-violet-700 px-2 py-1 text-xs rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-auto">
                <a
                  href={project.github}
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-black"
                >
                  <FaGithub /> Code
                </a>

                <a
                  href={project.live}
                  className="flex items-center gap-2 text-sm text-violet-600 hover:text-violet-800"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;