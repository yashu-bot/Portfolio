import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

export default function Resume() {
  return (
    <section
      id="resume"
      className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center text-blue-400 mb-12"
        >
          Resume
        </motion.h2>

        {/* Resume Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 
                        rounded-3xl p-10 shadow-[0_0_40px_rgba(59,130,246,0.2)]">

          <div className="grid md:grid-cols-2 gap-10">

            {/* Left Side */}
            <div>
              <h3 className="text-2xl font-semibold text-blue-300 mb-4">
                Yashwanth G S
                </h3>

                <p className="text-gray-300 mb-2">
                Frontend Developer
                </p>

                <p className="text-gray-400 mb-6">
                📍 India
                </p>

                <h4 className="text-xl font-semibold text-blue-400 mb-3">
                Education
                </h4>

                <p className="text-gray-300 mb-6">
                B.Tech in Computer Science Engineering  
                <br />
                </p>
              <h4 className="text-xl font-semibold text-blue-400 mb-3">
  Key Skills
</h4>

<div className="flex flex-wrap gap-3 mb-6">
  {[
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Responsive Design",
    "Git & GitHub",
    "Basic C",
  ].map((skill, index) => (
    <span
      key={index}
      className="px-4 py-1 text-sm rounded-full 
                 bg-blue-500/20 border border-blue-400/30 
                 text-blue-300"
    >
      {skill}
    </span>
  ))}
</div>

              <h4 className="text-xl font-semibold text-blue-400 mb-3">
                Projects
              </h4>
              <ul className="text-gray-300 space-y-2">
                
                <li>• MedScan 360</li>
                <li>• StudyHub</li>
                <li>• Project Manager</li>
              </ul>
            </div>

          </div>

          {/* Download Button */}
          <div className="text-center mt-10">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-3 
                         px-6 py-3 
                         bg-blue-500 hover:bg-blue-600 
                         text-white rounded-lg 
                         transition duration-300 
                         shadow-[0_0_20px_rgba(59,130,246,0.6)]"
            >
              <FaDownload />
              Download Resume
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}