import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import profileImage from "../assets/profile.jpg"; // ✅ Correct Import

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black text-white"
    >
      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-cyan-400 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>

      <div className="text-center z-10 px-6">

        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="w-40 h-40 rounded-full border-4 border-blue-500 shadow-[0_0_40px_#3b82f6] overflow-hidden">
            <img
              src={profileImage}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Hi, I'm Yashwanth G S
        </motion.h1>

        {/* Typing Animation */}
        <div className="text-xl md:text-2xl text-blue-400 mb-6">
          <TypeAnimation
            sequence={[
              "AI Engineer",
              1500,
              "Machine Learning Developer",
              1500,
              "Full Stack Enthusiast",
              1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-2xl">

          <a
            href="https://github.com/yashu-bot"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-110 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/yashwanth-g-s-78313a339"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-110 transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.instagram.com/yashwanth_g_s_/?next=%2Fyashwanth_g_s"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-110 transition duration-300"
          >
            <FaInstagram />
          </a>

        </div>

      </div>
    </section>
  );
}