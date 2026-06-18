import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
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

  const handleSubmit = (e) => {
    e.preventDefault();

    // For now just log (later we can connect EmailJS)
    console.log("Form Data:", formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-50 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Contact Me
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Feel free to reach out for collaboration, internships,
          or project opportunities. I usually respond quickly.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side - Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-md space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full bg-violet-600 text-white py-3 rounded-lg font-semibold hover:bg-violet-700 transition"
            >
              Send Message
            </button>
          </form>

          {/* Right Side - Info */}
          <div className="flex flex-col justify-center space-y-6">

            <div>
              <h3 className="text-xl font-bold mb-2">
                Let’s Connect
              </h3>
              <p className="text-gray-600">
                I'm open to internships, freelance work, and
                collaboration on AI or web development projects.
              </p>
            </div>

            <div className="space-y-3 text-gray-700">

              <p className="flex items-center gap-2">
                <FaEnvelope /> dpm.it24800@gmail.com
              </p>

              <p className="flex items-center gap-2">
                <FaGithub /> github.com/dpm24800
              </p>

              <p className="flex items-center gap-2">
                <FaLinkedin /> linkedin.com/in/dpm24800
              </p>

            </div>

            {/* Social Buttons */}
            <div className="flex gap-4 text-2xl mt-4">
              <a href="https://github.com/dpm24800">
                <FaGithub className="hover:text-black" />
              </a>

              <a href="#">
                <FaLinkedin className="hover:text-blue-600" />
              </a>

              <a href="mailto:dpm.it24800@gmail.com">
                <FaEnvelope className="hover:text-violet-600" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;