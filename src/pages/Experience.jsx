import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Building2, CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import "../CSS/Experience.css";

const responsibilities = [
  "Developed backend web applications using Python and Django.",
  "Built secure REST APIs using Django REST Framework.",
  "Designed and optimized MySQL and SQLite databases.",
  "Implemented authentication and authorization.",
  "Fixed bugs and optimized application performance.",
  "Collaborated with developers using Git and GitHub.",
  "Participated in Agile software development.",
  "Wrote clean, maintainable and reusable code.",
];

const technologies = [
  'Python, Django, Django REST Framework, REST APIs, MySQL, SQLite, Flask, Git, GitHub, Postman, HTML, CSS, JavaScript'
];

const highlights = [
  { value: "1+", label: "Years of Experience" },
  { value: "20+", label: "Features Developed" },  
  { value: "REST API", label: "Development" },
  { value: "Agile Team", label: "Collaboration" },
];

export default function Experience() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.section className="container experience-container" id="experience" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="card experience-card">
        <motion.h2 className="experience-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Professional Experience
        </motion.h2>
        <p className="experience-subtitle">1+ Year of Professional Experience as a Python Developer</p>
        <p className="experience-introduction">
          Python Developer with 1+ year of professional experience in developing secure and scalable web applications using Python, Django, and Django REST Framework. Skilled in REST API development, MySQL, SQLite, Git, and GitHub. Passionate about writing clean, maintainable code and building reliable backend solutions.
        </p>

        <motion.article className="experience-role-card" initial={{ opacity: 0, y: 20, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }} viewport={{ once: true }}>
          <div className="experience-role-header">
            <div>
              <h3>Python Developer</h3>
              <p className="experience-company"><Building2 size={16} /> SSP Technology Pvt. Ltd.</p>
            </div>
            <div className="experience-role-meta">
              <span><CalendarDays size={14} /> July 2025 – Present</span>
              <span><MapPin size={14} /> Pune, Maharashtra, India</span>
            </div>
          </div>

          <h4>Responsibilities</h4>
          <ul className="experience-responsibilities">
            {responsibilities.map((responsibility) => <li key={responsibility}><CheckCircle2 size={15} /> {responsibility}</li>)}
          </ul>

          <h4>Tech Stack</h4>
          <div className="experience-tech">
            {technologies.map((technology) => <span key={technology} className="tech-badge">{technology}</span>)}
          </div>
        </motion.article>

        <div className="experience-highlights">
          {highlights.map((highlight, index) => (
            <motion.div key={highlight.value} className="experience-highlight" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.03 }} transition={{ duration: 0.4, delay: index * 0.1 }} viewport={{ once: true }}>
              <strong>{highlight.value}</strong>
              <span>{highlight.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
