import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  
  {
    title: "MedScan 360",
    description:
      "Smart emergency healthcare system using facial recognition and real-time location sharing.",
    tech: ["JavaScript", "Face Recognition", "SQLite","TypeScript", "React","AI"],
    github: "https://github.com/yashu-bot/MedScan",
    live: "https://med-scan360.vercel.app/",
  },
  {
    title: "StudyHub Portal",
    description:
      "DBMS-based student-teacher portal with quizzes, timetable, and study materials.",
    tech: ["HTML", "CSS", "PHP", "MySQL"],
    github: "https://github.com/YOUR_USERNAME/studyhub",
    live: "https://your-studyhub-live-link.com",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center text-blue-400 mb-16"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 
                         rounded-2xl p-6 shadow-lg 
                         hover:shadow-blue-500/30 
                         transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4 text-blue-300">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-1 text-sm font-medium rounded-full 
                               bg-gradient-to-r from-blue-500/20 to-cyan-400/20 
                               border border-blue-400/30 
                               text-blue-300 
                               backdrop-blur-md 
                               hover:scale-110 
                               hover:shadow-[0_0_15px_#3b82f6] 
                               transition duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">

                {/* GitHub Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 
                             bg-blue-500/20 border border-blue-400/30 
                             text-blue-300 rounded-lg 
                             hover:bg-blue-500 hover:text-white 
                             transition duration-300"
                >
                  <FaGithub /> Code
                </a>

                {/* Live Button */}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 
                             bg-cyan-400/20 border border-cyan-400/30 
                             text-cyan-300 rounded-lg 
                             hover:bg-cyan-400 hover:text-black 
                             transition duration-300"
                >
                  <FaExternalLinkAlt /> Live
                </a>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}