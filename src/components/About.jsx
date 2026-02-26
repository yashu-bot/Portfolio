import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import profileImage from "../assets/profile.jpg";

export default function About() {
  const [showLines, setShowLines] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLines(true);
    }, 2000); // simulate pressing enter after 2 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - CMD STYLE */}
        <div className="bg-black border border-green-500/30 rounded-2xl p-6 
                        shadow-[0_0_30px_rgba(34,197,94,0.3)] font-mono text-green-400">

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            C:\Users\Yashwanth&gt; whoami
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-2"
          >
            Yashwanth G S
          </motion.p>

          {showLines && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="mt-4 space-y-2"
            >
              <p>C:\Users\Yashwanth&gt; role</p>
                <p>Computer Science Student | Frontend Developer</p>

                <p className="mt-4">
                Passionate about building real-world AI-powered applications.
                </p>

                

                <p>
                Focused on problem solving, scalable system design, and practical innovation.
                </p>

                <p>
                Currently seeking internship opportunities
                </p>
            </motion.div>
          )}
        </div>

        {/* RIGHT SIDE - IMAGE WITH SCROLL ANIMATION */}
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="w-80 h-96 rounded-3xl 
                          bg-white/5 backdrop-blur-xl 
                          border border-blue-500/30 
                          shadow-[0_0_40px_rgba(59,130,246,0.4)] 
                          overflow-hidden">

            <img
              src={profileImage}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}