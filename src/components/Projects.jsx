// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// function Projects() {
// const projects = [
// {
// title: "DigitDecoder",
// description:
// "A PyTorch-powered handwritten digit recognizer that allows users to draw or upload digit images and receive real-time predictions through a Streamlit interface.",
// tech: ["Python", "PyTorch", "CNN", "Streamlit"],
// github: "https://github.com/dpm24800",
// live: "https://dpm24800-digitdecoder.streamlit.app/",
// },
// {
// title: "Employee Burnout AI Predictor",
// description:
// "Machine learning application that predicts employee burnout levels using workplace and lifestyle metrics with automated risk assessment.",
// tech: ["Python", "Scikit-Learn", "XGBoost", "Flask"],
// github: "https://github.com/dpm24800",
// live: "",
// },
// {
// title: "Student Performance Predictor",
// description:
// "End-to-end ML project that predicts student performance using demographic and academic features with complete EDA and feature engineering.",
// tech: ["Python", "Pandas", "Scikit-Learn"],
// github: "https://github.com/dpm24800",
// live: "",
// },
// {
// title: "OpenVisionOCR",
// description:
// "OCR and translation web application supporting multilingual text extraction, translation, and downloadable session history.",
// tech: ["Python", "EasyOCR", "Streamlit"],
// github: "https://github.com/dpm24800",
// live: "",
// },
// {
// title: "Top Jobs Scraper",
// description:
// "Automated web scraping pipeline that collects, cleans, deduplicates, and exports job market data into structured CSV files.",
// tech: ["Python", "Selenium", "Pandas"],
// github: "https://github.com/dpm24800",
// live: "",
// },
// {
// title: "Project Scaffolder",
// description:
// "CLI utility published on PyPI that generates project folder structures from tree-style templates for faster development setup.",
// tech: ["Python", "Click", "CLI"],
// github: "https://github.com/dpm24800",
// live: "",
// },
// ];

// return ( 
//     <section
//    id="projects"
//    className="min-h-screen py-20 px-6 bg-white dark:bg-gray-950 text-black dark:text-white"> 
//  <div className="max-w-6xl mx-auto">

//     {/* Section Header */}
//     <div className="text-center mb-14">

//       <h2 className="text-4xl font-bold mb-4">
//         Featured Projects
//       </h2>

//       <p className="text-gray-600 max-w-3xl mx-auto">
//         A collection of Machine Learning, Deep Learning,
//         Data Science, and Software Development projects
//         built to strengthen practical problem-solving
//         and engineering skills.
//       </p>

//     </div>

//     {/* Projects Grid */}
//     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//       {projects.map((project, index) => (
//         <div
//           key={index}
//           className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
//         >

//           {/* Card Content */}
//           <div className="p-6">

//             <h3 className="text-xl font-bold text-violet-700 mb-3">
//               {project.title}
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed mb-5">
//               {project.description}
//             </p>

//             {/* Tech Stack */}
//             <div className="flex flex-wrap gap-2 mb-6">

//               {project.tech.map((tech) => (
//                 <span
//                   key={tech}
//                   className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-medium"
//                 >
//                   {tech}
//                 </span>
//               ))}

//             </div>

//             {/* Buttons */}
//             <div className="flex gap-4">

//               <a
//                 href={project.github}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black transition"
//               >
//                 <FaGithub />
//                 Code
//               </a>

//               {project.live && (
//                 <a
//                   href={project.live}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="flex items-center gap-2 bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition"
//                 >
//                   <FaExternalLinkAlt />
//                   Demo
//                 </a>
//               )}

//             </div>

//           </div>

//         </div>
//       ))}

//     </div>

//   </div>
// </section>

// );
// }

// export default Projects;

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "DigitDecoder",
      description:
        "A PyTorch-powered handwritten digit recognizer that allows users to draw or upload digit images and receive real-time predictions through a Streamlit interface.",
      tech: ["Python", "PyTorch", "CNN", "Streamlit"],
      github: "https://github.com/dpm24800",
      live: "https://dpm24800-digitdecoder.streamlit.app/",
    },
    {
      title: "Employee Burnout AI Predictor",
      description:
        "Machine learning application that predicts employee burnout levels using workplace and lifestyle metrics with automated risk assessment.",
      tech: ["Python", "Scikit-Learn", "XGBoost", "Flask"],
      github: "https://github.com/dpm24800",
      live: "",
    },
    {
      title: "Student Performance Predictor",
      description:
        "End-to-end ML project that predicts student performance using demographic and academic features with complete EDA and feature engineering.",
      tech: ["Python", "Pandas", "Scikit-Learn"],
      github: "https://github.com/dpm24800",
      live: "",
    },
    {
      title: "OpenVisionOCR",
      description:
        "OCR and translation web application supporting multilingual text extraction, translation, and downloadable session history.",
      tech: ["Python", "EasyOCR", "Streamlit"],
      github: "https://github.com/dpm24800",
      live: "",
    },
    {
      title: "Top Jobs Scraper",
      description:
        "Automated web scraping pipeline that collects, cleans, deduplicates, and exports job market data into structured CSV files.",
      tech: ["Python", "Selenium", "Pandas"],
      github: "https://github.com/dpm24800",
      live: "",
    },
    {
      title: "Project Scaffolder",
      description:
        "CLI utility published on PyPI that generates project folder structures from tree-style templates for faster development setup.",
      tech: ["Python", "Click", "CLI"],
      github: "https://github.com/dpm24800",
      live: "",
    },
  ];

  // Grid container orchestration (staggered entrance)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Individual card pop and slide up
  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6 bg-white dark:bg-gray-950 text-black dark:text-white"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            A collection of Machine Learning, Deep Learning, Data Science, and
            Software Development projects built to strengthen practical
            problem-solving and engineering skills.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
              }}
              className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-between border border-gray-100 dark:border-gray-900"
            >
              {/* Card Content */}
              <div className="p-6 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-xl font-bold text-violet-700 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black transition"
                    >
                      <FaGithub />
                      Code
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition"
                      >
                        <FaExternalLinkAlt />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;