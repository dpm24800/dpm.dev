// import { useState } from "react";
// import toast from "react-hot-toast";
// import emailjs from "@emailjs/browser";
// import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

// function Contact() {
//   const EMAIL = import.meta.env.VITE_EMAIL;
//   const GITHUB = import.meta.env.VITE_GITHUB;
//   const LINKEDIN = import.meta.env.VITE_LINKEDIN;
//   const GHUB = import.meta.env.VITE_GHUB;
//   const LKDIN = import.meta.env.VITE_LKDIN;


//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const loadingToast = toast.loading("Sending message...");

//     try {
//       await emailjs.send(
//         import.meta.env.VITE_EMAILJS_SERVICE_ID,
//         import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//         {
//           name: formData.name,
//           email: formData.email,
//           message: formData.message,
//         },
//         import.meta.env.VITE_EMAILJS_PUBLIC_KEY
//       );

//       toast.dismiss(loadingToast);

//       toast.success(
//         "Message sent successfully! I'll get back to you soon."
//       );

//       setFormData({
//         name: "",
//         email: "",
//         message: "",
//       });
//     } catch (error) {
//       console.error("EmailJS Error:", error);

//       toast.dismiss(loadingToast);

//       toast.error(
//         "Failed to send message. Please try again."
//       );
//     }
//   };

//   return (
//     <section
//       id="contact"
//       className="min-h-screen bg-gray-50 dark:bg-gray-900 text-black dark:text-white py-20 px-6"
//     >
//       <div className="max-w-6xl mx-auto">

//         {/* Heading */}
//         <div className="text-center mb-14">
//           <h2 className="text-4xl font-bold mb-4">
//             Contact Me
//           </h2>

//           <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             Feel free to reach out for collaboration, internships,
//             or project opportunities. I usually respond quickly.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-12">

//           {/* Left - Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md space-y-4"
//           >
//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
//               required
//             />

//             <input
//               type="email"
//               name="email"
//               placeholder="Your Email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
//               required
//             />

//             <textarea
//               name="message"
//               placeholder="Your Message"
//               rows="5"
//               value={formData.message}
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
//               required
//             />

//             <button
//               type="submit"
//               className="w-full bg-violet-600 text-white py-3 rounded-lg font-semibold hover:bg-violet-700 transition"
//             >
//               Send Message
//             </button>
//           </form>

//           {/* Right - Info */}
//           <div className="flex flex-col justify-center space-y-6">

//             <div>
//               <h3 className="text-2xl font-bold mb-2">
//                 Let’s Connect
//               </h3>

//               <p className="text-gray-600 dark:text-gray-300">
//                 I'm open to internships, freelance work, and collaboration
//                 on AI and full-stack development projects.
//               </p>
//             </div>

//             {/* Contact Info */}
//             <div className="space-y-3 text-gray-700 dark:text-gray-300">

//               <p className="flex items-center gap-2">
//                 <FaEnvelope /> {EMAIL}
//               </p>

//               <p className="flex items-center gap-2">
//                 <FaGithub /> {GHUB}
//               </p>

//               <p className="flex items-center gap-2">
//                 <FaLinkedin /> {LKDIN}
//               </p>

//             </div>

//             {/* Social Icons */}
//             <div className="flex gap-5 text-2xl mt-4">

//               <a
//                 href={GITHUB}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="hover:text-black dark:hover:text-white transition"
//               >
//                 <FaGithub />
//               </a>

//               <a
//                 href={LINKEDIN}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 <FaLinkedin />
//               </a>

//               <a
//                 href= {`mailto:${EMAIL}`} //"mailto:dpm.it24800@gmail.com"
//                 className="hover:text-violet-600 transition"
//               >
//                 <FaEnvelope />
//               </a>

//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;

import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  const EMAIL = import.meta.env.VITE_EMAIL;
  const GITHUB = import.meta.env.VITE_GITHUB;
  const LINKEDIN = import.meta.env.VITE_LINKEDIN;
  const GHUB = import.meta.env.VITE_GHUB;
  const LKDIN = import.meta.env.VITE_LKDIN;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loadingToast = toast.loading("Sending message...");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.dismiss(loadingToast);
      toast.success("Message sent successfully! I'll get back to you soon.");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.dismiss(loadingToast);
      toast.error("Failed to send message. Please try again.");
    }
  };

  // Stagger configurations for the right-side layout items
  const rightContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Card slide-up settings matching your About page grid elements
  const rightItemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-50 dark:bg-gray-900 text-black dark:text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Heading Header Animating into view */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Feel free to reach out for collaboration, internships, or project
            opportunities. I usually respond quickly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Left - Form (Slides in from Left like your About Description text) */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.2 }}
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />

            <button
              type="submit"
              className="w-full bg-violet-600 text-white py-3 rounded-lg font-semibold hover:bg-violet-700 transition"
            >
              Send Message
            </button>
          </motion.form>

          {/* Right - Info blocks (Staggered cascading slide up matching About page grids) */}
          <motion.div 
            variants={rightContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="flex flex-col justify-center space-y-6"
          >
            <motion.div variants={rightItemVariants}>
              <h3 className="text-2xl font-bold mb-2">Let’s Connect</h3>
              <p className="text-gray-600 dark:text-gray-300">
                I'm open to internships, freelance work, and collaboration on
                AI and full-stack development projects.
              </p>
            </motion.div>

            {/* Contact Info Text Blocks */}
            <motion.div variants={rightItemVariants} className="space-y-3 text-gray-700 dark:text-gray-300">
              <p className="flex items-center gap-2">
                <FaEnvelope /> {EMAIL}
              </p>
              <p className="flex items-center gap-2">
                <FaGithub /> {GHUB}
              </p>
              <p className="flex items-center gap-2">
                <FaLinkedin /> {LKDIN}
              </p>
            </motion.div>

            {/* Social Icons Interactive Trigger */}
            <motion.div variants={rightItemVariants} className="flex gap-5 text-2xl mt-4">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="hover:text-black dark:hover:text-white transition"
              >
                <FaGithub />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-600 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="hover:text-violet-600 transition"
              >
                <FaEnvelope />
              </a>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;