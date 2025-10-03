import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Download } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-gray-900 dark:from-gray-900 dark:to-gray-800 dark:text-gray-100 transition-colors">
      {/* Header */}
      <header className="border-b bg-white/70 dark:bg-gray-800/70 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-10 text-center flex flex-col items-center">
          {/* Profile Photo */}
          <img
            src="images/gagan.jpg"
            alt="Profile"
            className="w-32 h-32 rounded-full shadow-lg border-4 border-white dark:border-gray-700 mb-4 object-cover"
          />

          {/* Name */}
          <motion.h1
            className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Gagan Kumar A
          </motion.h1>
          <p className="text-lg mt-2">💻 Computer Science & Engineering Student</p>

          {/* Contact Links */}
          <div className="flex flex-wrap justify-center gap-5 mt-4 text-sm">
            {/* Gmail (opens Gmail compose) */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=gagankumara4@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-blue-600"
            >
              <Mail size={16} /> gagankumara4@gmail.com
            </a>

            {/* Phone */}
            <span className="flex items-center gap-1">
              <Phone size={16} /> 7483054036
            </span>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/gagan-kumar-a-630721294"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-blue-600"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href="https://github.com/gagankumara18-byte"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-blue-600"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-10">
        {/* About */}
        <motion.section
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold mb-4">👤 About Me</h2>
          <p>
            Motivated and enthusiastic Computer Science and Engineering student with a strong
            foundation in programming, problem-solving, and teamwork. Passionate about building
            efficient applications and exploring new technologies.
          </p>
        </motion.section>

        {/* Education */}
        <motion.section
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-2xl font-semibold mb-4">🎓 Education</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <b>B.E. in CSE</b>, Global Academy of Technology — Expected 2027
            </li>
            <li>
              <b>Diploma in CSE</b>, M.S. Ramaiah Polytechnic — 2024 (CGPA 8.71)
            </li>
            <li>
              <b>10th Standard</b>, BEL High School — 2021 (79.04%)
            </li>
          </ul>
        </motion.section>

        {/* Skills */}
        <motion.section
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold mb-4">🛠️ Skills</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <b>Programming:</b> C, Java, Python, Spring Boot
            </div>
            <div>
              <b>Web:</b> HTML, CSS, JavaScript, Bootstrap, React.js
            </div>
            <div>
              <b>Databases:</b> MySQL, MongoDB
            </div>
            <div>
              <b>Tools/OS:</b> VS Code, Eclipse, Netbeans, Cisco
            </div>
            <div>
              <b>OS:</b> Windows, Linux, Ubuntu
            </div>
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-semibold mb-4">🚀 Projects</h2>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <a
                href="https://github.com/gagankumara18-byte/Canteen-Management-System"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-blue-600 hover:underline"
              >
                Canteen Management System
              </a>{" "}
              — A full-stack web application that automates food ordering, billing, and inventory tracking in a canteen.
              Students and staff can browse the menu, place orders, and make payments online, while administrators can manage items, track stock, and monitor daily sales.
              The system reduces waiting time, improves accuracy in billing, and provides real-time analytics for efficient canteen operations.
              <i> Tech: React.js, Spring Boot, MySQL</i>
            </li>

            <li>
              <a
                href="https://github.com/gagankumara18-byte/Hotel-Booking-System"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-blue-600 hover:underline"
              >
                Hotel Booking Web App (E-Stay)
              </a>{" "}
              — A web-based hotel booking application designed to make the process of searching, booking, and managing hotel accommodations simple, fast, and reliable.
              The platform allows travelers to find suitable hotels based on their preferences such as location, price, room type, and amenities.
              <i> Tech: HTML, CSS, JavaScript, Java</i>
            </li>
          </ul>

        </motion.section>

        {/* Certifications */}
        <motion.section
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-semibold mb-4">🏆 Certifications</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Operating System Basics — CISCO Networking Academy (Dec 2024)</li>
            <li>Python Clean Coding — Infosys Springboard (Dec 2024)</li>
            <li>Java Programming — Simplilearn (May 2025)</li>
            <li>Docker Certificate — Global Academy of Technology (Apr 2025)</li>
          </ul>
        </motion.section>

        {/* Contact */}
        <motion.section
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 text-center"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold mb-3">📬 Contact</h2>
          <p>Bengaluru, India</p>
          <p>Email: gagankumara4@gmail.com</p>
          <p>Phone: 7483054036</p>
          <a
            className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-xl bg-white text-blue-700 font-medium shadow hover:scale-105 transition"
            href="/Gagan_Resume.pdf"
            download
          >
            <Download size={18} /> Download Resume
          </a>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-8 text-center text-xs text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Gagan Kumar A. All rights reserved.
      </footer>
    </div>
  );
}
