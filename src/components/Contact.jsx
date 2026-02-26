import { motion } from "framer-motion";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_v078zal",
        "template_bwdyc9m",
        form.current,
        "KlpUdPGd54EdriAzj"
      )
      .then(
        () => {
          alert("Message Sent Successfully 🚀");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-6 py-20 relative"
    >
      <div className="max-w-3xl w-full text-center z-10">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-blue-400 mb-10"
        >
          Let's Connect 🚀
        </motion.h2>

        <div className="bg-gray-800 border border-gray-700 
                        rounded-2xl p-10 shadow-xl">

          {/* Contact Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="flex flex-col gap-6"
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="bg-gray-900 border border-gray-600 
                         rounded-lg p-4 text-white 
                         focus:outline-none focus:ring-2 
                         focus:ring-blue-500"
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="bg-gray-900 border border-gray-600 
                         rounded-lg p-4 text-white 
                         focus:outline-none focus:ring-2 
                         focus:ring-blue-500"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="bg-gray-900 border border-gray-600 
                         rounded-lg p-4 text-white 
                         focus:outline-none focus:ring-2 
                         focus:ring-blue-500 resize-none"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 
                         text-white py-3 rounded-lg 
                         transition duration-300"
            >
              Send Message
            </button>
          </form>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-8 text-2xl">

            <a
              href="https://github.com/yashu-bot"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/yashwanth-g-s-78313a339"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://instagram.com/yashwanth_g_s_/?next=%2Fyashwanth_g_s"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition duration-300"
            >
              <FaInstagram />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}