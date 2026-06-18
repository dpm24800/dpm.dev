// import {
//   FaPython,
//   FaJs,
//   FaReact,
//   FaNode,
//   FaGithub,
//   FaDatabase,
// } from "react-icons/fa";

// import {
//   SiMongodb,
//   SiExpress,
//   SiPandas,
//   SiNumpy,
//   SiScikitlearn,
//   SiTensorflow,
//   SiStreamlit,
// } from "react-icons/si";

// function Skills() {
//   const skills = [
//     { name: "Python", icon: <FaPython />, color: "text-yellow-500" },
//     { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
//     { name: "React", icon: <FaReact />, color: "text-blue-500" },
//     { name: "Node.js", icon: <FaNode />, color: "text-green-600" },
//     { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
//     { name: "Express", icon: <SiExpress />, color: "text-gray-700" },
//     { name: "SQL", icon: <FaDatabase />, color: "text-indigo-500" },
//     { name: "GitHub", icon: <FaGithub />, color: "text-black" },

//     { name: "NumPy", icon: <SiNumpy />, color: "text-blue-400" },
//     { name: "Pandas", icon: <SiPandas />, color: "text-purple-500" },
//     { name: "Scikit-learn", icon: <SiScikitlearn />, color: "text-orange-500" },
//     { name: "TensorFlow", icon: <SiTensorflow />, color: "text-red-500" },
//     { name: "Streamlit", icon: <SiStreamlit />, color: "text-pink-500" },
//   ];

//   return (
//     <section id="skills" className="min-h-screen py-20 px-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white">
//       <div className="max-w-6xl mx-auto">

//         {/* Heading */}
//         <h2 className="text-4xl font-bold text-center mb-4">
//           Skills & Technologies
//         </h2>

//         <p className="text-center text-gray-600 max-w-3xl mx-auto mb-14">
//           I work across Full Stack Development and Machine Learning,
//           building real-world projects using modern tools and frameworks.
//         </p>

//         {/* Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

//           {skills.map((skill) => (
//             <div
//               key={skill.name}
//               className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center
//                          hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer"
//             >
//               <div className={`text-4xl mb-3 ${skill.color}`}>
//                 {skill.icon}
//               </div>

//               <p className="text-gray-700 font-semibold text-center">
//                 {skill.name}
//               </p>
//             </div>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }

// export default Skills;

// -------------------------------------------------------------------------------------------------------------
// import { motion } from "framer-motion";
// import {
//   FaPython,
//   FaJs,
//   FaReact,
//   FaNode,
//   FaGithub,
//   FaDatabase,
// } from "react-icons/fa";

// import {
//   SiMongodb,
//   SiExpress,
//   SiPandas,
//   SiNumpy,
//   SiScikitlearn,
//   SiTensorflow,
//   SiStreamlit,
// } from "react-icons/si";

// function Skills() {
//   const skills = [
//     { name: "Python", icon: <FaPython />, color: "text-yellow-500" },
//     { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
//     { name: "React", icon: <FaReact />, color: "text-blue-500" },
//     { name: "Node.js", icon: <FaNode />, color: "text-green-600" },
//     { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
//     { name: "Express", icon: <SiExpress />, color: "text-gray-700" },
//     { name: "SQL", icon: <FaDatabase />, color: "text-indigo-500" },
//     { name: "GitHub", icon: <FaGithub />, color: "text-black" },

//     { name: "NumPy", icon: <SiNumpy />, color: "text-blue-400" },
//     { name: "Pandas", icon: <SiPandas />, color: "text-purple-500" },
//     { name: "Scikit-learn", icon: <SiScikitlearn />, color: "text-orange-500" },
//     { name: "TensorFlow", icon: <SiTensorflow />, color: "text-red-500" },
//     { name: "Streamlit", icon: <SiStreamlit />, color: "text-pink-500" },
//   ];

//   // Animation variants for the parent grid
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1, // Delays the next child animation by 0.1s
//       },
//     },
//   };

//   // Animation variants for each individual card
//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 }, // Start 30px lower and invisible
//     visible: { 
//       opacity: 1, 
//       y: 0, 
//       transition: { type: "spring", stiffness: 100, damping: 15 } 
//     },
//   };

//   return (
//     <section id="skills" className="min-h-screen py-20 px-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white">
//       <div className="max-w-6xl mx-auto">

//         {/* Heading Animation */}
//         <motion.h2 
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl font-bold text-center mb-4"
//         >
//           Skills & Technologies
//         </motion.h2>

//         <motion.p 
//           initial={{ opacity: 0, y: -10 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//           className="text-center text-gray-600 max-w-3xl mx-auto mb-14"
//         >
//           I work across Full Stack Development and Machine Learning,
//           building real-world projects using modern tools and frameworks.
//         </motion.p>

//         {/* Animated Grid Container */}
//         <motion.div 
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-100px" }} // Triggers when element is 100px from viewport
//           className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
//         >

//           {skills.map((skill) => (
//             <motion.div
//               key={skill.name}
//               variants={itemVariants}
//               className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center
//                          hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer"
//             >
//               <div className={`text-4xl mb-3 ${skill.color}`}>
//                 {skill.icon}
//               </div>

//               <p className="text-gray-700 font-semibold text-center">
//                 {skill.name}
//               </p>
//             </motion.div>
//           ))}

//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default Skills;

// -------------------------------------------------------------------------------------------------------------

import { motion } from "framer-motion";
import {
  FaPython,
  FaJs,
  FaReact,
  FaNode,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiStreamlit,
} from "react-icons/si";

function Skills() {
  const skills = [
    { name: "Python", icon: <FaPython />, color: "text-yellow-500" },
    { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
    { name: "React", icon: <FaReact />, color: "text-blue-500" },
    { name: "Node.js", icon: <FaNode />, color: "text-green-600" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
    { name: "Express", icon: <SiExpress />, color: "text-gray-700" },
    { name: "SQL", icon: <FaDatabase />, color: "text-indigo-500" },
    { name: "GitHub", icon: <FaGithub />, color: "text-black" },

    { name: "NumPy", icon: <SiNumpy />, color: "text-blue-400" },
    { name: "Pandas", icon: <SiPandas />, color: "text-purple-500" },
    { name: "Scikit-learn", icon: <SiScikitlearn />, color: "text-orange-500" },
    { name: "TensorFlow", icon: <SiTensorflow />, color: "text-red-500" },
    { name: "Streamlit", icon: <SiStreamlit />, color: "text-pink-500" },
  ];

  // Animation variants for the parent grid container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08, // Slightly faster stagger for continuous scroll feel
      },
    },
  };

  // Animation variants for individual skill cards
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    },
  };

  return (
    <section id="skills" className="min-h-screen py-20 px-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading Animation - triggers scrolling down & up */}
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-4"
        >
          Skills & Technologies
        </motion.h2>

        {/* Paragraph Animation - triggers scrolling down & up */}
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-gray-600 max-w-3xl mx-auto mb-14"
        >
          I work across Full Stack Development and Machine Learning,
          building real-world projects using modern tools and frameworks.
        </motion.p>

        {/* Animated Grid Container - triggers scrolling down & up */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >

          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
              }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center cursor-pointer transition-colors duration-300"
            >
              <div className={`text-4xl mb-3 ${skill.color}`}>
                {skill.icon}
              </div>

              <p className="text-gray-700 font-semibold text-center">
                {skill.name}
              </p>
            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}

export default Skills;