// function About() {
//   return (
//     <section
//       id="about"
//       className="min-h-screen flex items-center px-6 py-20 bg-white text-black dark:bg-gray-900 dark:text-white"
//     >
//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

//         {/* Left Side */}
//         <div>
//           <h2 className="text-4xl font-bold mb-6">
//             About Me
//           </h2>

//           <p className="text-gray-700 text-lg leading-relaxed mb-4">
//             I'm Dipak, an ICT student from Kathmandu, Nepal,
//             passionate about building modern web applications
//             and solving real-world problems through technology.
//           </p>

//           <p className="text-gray-700 text-lg leading-relaxed mb-4">
//             My primary focus is Full Stack Development using
//             React, Node.js, Express, and MongoDB. I enjoy
//             creating responsive user interfaces, designing APIs,
//             and building complete applications from frontend
//             to backend.
//           </p>

//           <p className="text-gray-700 text-lg leading-relaxed">
//             Alongside web development, I am exploring Machine
//             Learning and Deep Learning. My goal is to combine
//             software engineering and AI to build impactful,
//             intelligent applications.
//           </p>
//         </div>

//         {/* Right Side */}
//         <div className="grid grid-cols-2 gap-6">

//           <div className="bg-white p-6 rounded-xl shadow-md text-center">
//             <h3 className="text-3xl font-bold text-violet-600">
//               MERN
//             </h3>
//             <p className="text-gray-600 mt-2">
//               Full Stack Development
//             </p>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-md text-center">
//             <h3 className="text-3xl font-bold text-violet-600">
//               ML/DL
//             </h3>
//             <p className="text-gray-600 mt-2">
//               AI & Data Science
//             </p>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-md text-center">
//             <h3 className="text-3xl font-bold text-violet-600">
//               React
//             </h3>
//             <p className="text-gray-600 mt-2">
//               Frontend Development
//             </p>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-md text-center">
//             <h3 className="text-3xl font-bold text-violet-600">
//               Node.js
//             </h3>
//             <p className="text-gray-600 mt-2">
//               Backend Development
//             </p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// export default About;

import { motion } from "framer-motion";

function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-6 py-20 bg-white text-black dark:bg-gray-900 dark:text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6"> About Me </h2>

          <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
            I'm Dipak, an ICT student from Kathmandu, Nepal,
            passionate about building modern web applications
            and solving real-world problems through technology.
          </p>

          <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
            My primary focus is Full Stack Development using
            React, Node.js, Express, and MongoDB. I enjoy
            creating responsive user interfaces, designing APIs,
            and building complete applications from frontend
            to backend.
          </p>

          <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
            Alongside web development, I am exploring Machine
            Learning and Deep Learning. My goal is to combine
            software engineering and AI to build impactful,
            intelligent applications.
          </p>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="grid grid-cols-2 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{
            staggerChildren: 0.15,
          }}
        >
          <motion.div
            variants={cardVariants}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center"
          >
            <h3 className="text-3xl font-bold text-violet-600">
              MERN
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Full Stack Development
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center"
          >
            <h3 className="text-3xl font-bold text-violet-600">
              ML/DL
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              AI & Data Science
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center"
          >
            <h3 className="text-3xl font-bold text-violet-600">
              React
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Frontend Development
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center"
          >
            <h3 className="text-3xl font-bold text-violet-600">
              Node.js
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Backend Development
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;