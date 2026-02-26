import { motion } from "framer-motion";
import {
  SiReact,
  SiFastapi,
  SiOpenai,
  SiFirebase,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
} from "react-icons/si";
import { FaCuttlefish } from "react-icons/fa";

export default function Skills() {
  const skills = [
    { icon: <SiReact size={40} />, name: "React" },
    { icon: <SiFastapi size={40} />, name: "FastAPI" },
    { icon: <SiOpenai size={40} />, name: "OpenAI" },
    { icon: <SiFirebase size={40} />, name: "Firebase" },
    { icon: <SiJavascript size={40} />, name: "JavaScript" },
    { icon: <SiPython size={40} />, name: "Python" },
    { icon: <SiHtml5 size={40} />, name: "HTML" },
    { icon: <SiCss3 size={40} />, name: "CSS" },
    { icon: <FaCuttlefish size={40} />, name: "C" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-6xl w-full text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-blue-400 mb-16"
        >
          My Skills
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 
                         rounded-2xl p-6 flex flex-col items-center 
                         shadow-lg hover:shadow-blue-500/30 
                         transition duration-300"
            >
              <div className="text-blue-400 mb-4">
                {skill.icon}
              </div>
              <p className="text-lg font-medium">{skill.name}</p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}