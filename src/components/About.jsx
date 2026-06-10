import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiCloud,
  FiTool,
  FiBookOpen,
  FiTarget,
} from "react-icons/fi";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiTensorflow,
  SiPytorch,
  SiOpencv,
  SiMongodb,
  SiMysql,
  SiGit,
  SiFigma,
  SiFlask,
  SiGooglecloud,
  SiOracle,
} from "react-icons/si";
import ScrollReveal from "./ScrollReveal";
import GridBackground from "./GridBackground";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <FiCode size={20} />,
    skills: ["Python", "C++", "Java", "JavaScript", "R", "SQL/PLSQL"],
  },
  {
    title: "ML/DL Frameworks",
    icon: <FiTarget size={20} />,
    skills: ["TensorFlow", "PyTorch", "YOLOv5", "OpenCV", "Scikit-learn"],
  },
  {
    title: "Web Development",
    icon: <FiCode size={20} />,
    skills: ["React.js", "Node.js", "Flask", "WebRTC", "HTML/CSS"],
  },
  {
    title: "Databases",
    icon: <FiDatabase size={20} />,
    skills: ["MongoDB", "MySQL", "NoSQL"],
  },
  {
    title: "Tools & Platforms",
    icon: <FiTool size={20} />,
    skills: [
      "GitHub",
      "VS Code",
      "Figma",
      "Jira",
      "LaTeX",
      "WSL",
      "Docker",
      "GitLab",
    ],
  },
  {
    title: "Cloud",
    icon: <FiCloud size={20} />,
    skills: ["Google Cloud Platform", "Oracle Cloud Infrastructure (OCI)"],
  },
];

const toolIcons = [
  { icon: <SiPython size={28} />, label: "Python", level: 92, color: "#3776AB" },
  { icon: <SiTensorflow size={28} />, label: "TensorFlow", level: 82, color: "#FF6F00" },
  { icon: <SiPytorch size={28} />, label: "PyTorch", level: 78, color: "#EE4C2C" },
  { icon: <SiOpencv size={28} />, label: "OpenCV", level: 75, color: "#5C3EE8" },
  { icon: <SiReact size={28} />, label: "React", level: 85, color: "#61DAFB" },
  { icon: <SiNodedotjs size={28} />, label: "Node.js", level: 80, color: "#339933" },
  { icon: <SiJavascript size={28} />, label: "JavaScript", level: 88, color: "#F7DF1E" },
  { icon: <SiFlask size={28} />, label: "Flask", level: 76, color: "#ffffff" },
  { icon: <SiMongodb size={28} />, label: "MongoDB", level: 72, color: "#47A248" },
  { icon: <SiMysql size={28} />, label: "MySQL", level: 78, color: "#4479A1" },
  { icon: <SiGit size={28} />, label: "Git", level: 85, color: "#F05032" },
  { icon: <SiGooglecloud size={28} />, label: "GCP", level: 65, color: "#4285F4" },
  { icon: <SiFigma size={28} />, label: "Figma", level: 70, color: "#F24E1E" },
  { icon: <SiOracle size={28} />, label: "Oracle", level: 60, color: "#F80000" },
];

const education = [
  {
    period: "2022 — 2027",
    title: "Integrated M.Sc. in Computer Science (AI & Data Science)",
    institution: "Cochin University of Science and Technology (CUSAT)",
    details: "GPA: 7.93/10 (till 6th semester) ",
  },
  {
    period: "2020 — 2022",
    title: "Higher Secondary (Science Stream)",
    institution: "M.E.S Raja Residential School",
    details: "",
  },
  {
    period: "2010 — 2020",
    title: "Secondary School",
    institution: "MEMS International School",
    details: "",
  },
];

// Animated SVG Skill Ring Component
function SkillRing({ tool, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (tool.level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -8, scale: 1.08 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        padding: "14px 16px",
        background: "var(--bg-primary)",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-color)",
        cursor: "default",
        minWidth: 90,
        transition: "border-color 0.3s, box-shadow 0.3s",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = tool.color;
        e.currentTarget.style.boxShadow = `0 0 20px ${tool.color}33, 0 8px 30px ${tool.color}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border-color)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* SVG Ring */}
      <div style={{ position: "relative", width: 76, height: 76 }}>
        <svg width={76} height={76} style={{ transform: "rotate(-90deg)" }}>
          {/* Background circle */}
          <circle
            cx={38}
            cy={38}
            r={radius}
            fill="none"
            stroke="var(--border-color)"
            strokeWidth={3}
          />
          {/* Animated progress circle */}
          <motion.circle
            cx={38}
            cy={38}
            r={radius}
            fill="none"
            stroke={tool.color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
            transition={{ duration: 1.5, delay: index * 0.08, ease: "easeOut" }}
            style={{
              filter: `drop-shadow(0 0 4px ${tool.color}66)`,
            }}
          />
        </svg>
        {/* Icon centered */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-secondary)",
          }}
        >
          {tool.icon}
        </div>
      </div>
      <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text-secondary)" }}>
        {tool.label}
      </span>
      <span style={{ fontSize: "0.65rem", fontWeight: 700, color: tool.color }}>
        {tool.level}%
      </span>
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      style={{ background: "var(--bg-surface)", position: "relative" }}
    >
      {/* Interactive Grid Background */}
      <GridBackground />

      <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
        <ScrollReveal>
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">
            Education, skills, and what drives me
          </p>
        </ScrollReveal>

        {/* Education Timeline */}
        <ScrollReveal delay={0.1}>
          <div style={{ marginBottom: 60 }}>
            <h3
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "var(--text-primary)",
              }}
            >
              <FiBookOpen size={20} style={{ color: "var(--color-primary)" }} />
              Education
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 6, borderColor: "var(--color-primary)" }}
                  style={{
                    display: "flex",
                    gap: 20,
                    padding: 20,
                    background: "var(--bg-primary)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-color)",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    transition: "border-color 0.3s, transform 0.3s",
                    borderLeft: "3px solid var(--color-primary)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--color-accent)",
                      whiteSpace: "nowrap",
                      minWidth: 110,
                      paddingTop: 2,
                    }}
                  >
                    {edu.period}
                  </span>
                  <div>
                    <h4
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      {edu.title}
                    </h4>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--text-secondary)",
                        marginBottom: 4,
                      }}
                    >
                      {edu.institution}
                    </p>
                    {edu.details && (
                      <p
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {edu.details}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <ScrollReveal delay={0.2}>
          <div style={{ marginBottom: 60 }}>
            <h3
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "var(--text-primary)",
              }}
            >
              <FiTarget size={20} style={{ color: "var(--color-primary)" }} />
              Technical Skills
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 16,
              }}
            >
              {skillCategories.map((cat) => (
                <motion.div
                  key={cat.title}
                  whileHover={{ y: -3 }}
                  style={{
                    padding: 20,
                    background: "var(--bg-primary)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-color)",
                    transition: "border-color 0.3s, box-shadow 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-primary)";
                    e.currentTarget.style.boxShadow = "0 8px 24px var(--glow-primary)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-color)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 14,
                      color: "var(--color-primary)",
                    }}
                  >
                    {cat.icon}
                    <span
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                      }}
                    >
                      {cat.title}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {cat.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{
                          scale: 1.08,
                          background: "var(--color-primary)",
                          color: "#fff",
                        }}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "var(--radius-xl)",
                          background: "var(--bg-surface)",
                          border: "1px solid var(--border-color)",
                          color: "var(--text-secondary)",
                          fontSize: "0.78rem",
                          fontWeight: 500,
                          cursor: "default",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Tools with Animated Skill Rings */}
        <ScrollReveal delay={0.3}>
          <div style={{ marginBottom: 60 }}>
            <h3
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "var(--text-primary)",
              }}
            >
              <FiTool size={20} style={{ color: "var(--color-primary)" }} />
              Tools & Technologies
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
                justifyContent: "center",
              }}
            >
              {toolIcons.map((tool, index) => (
                <SkillRing key={tool.label} tool={tool} index={index} />
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Career Goals */}
        <ScrollReveal delay={0.4}>
          <motion.div
            whileHover={{ y: -4 }}
            style={{
              padding: 28,
              background: "var(--bg-primary)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-color)",
              position: "relative",
              overflow: "hidden",
              transition: "border-color 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-accent)";
              e.currentTarget.style.boxShadow = "0 8px 30px var(--glow-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border-color)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: 12,
                color: "var(--color-accent)",
              }}
            >
              🎯 Career Goals
            </h3>
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
              }}
            >
              My goal is to contribute meaningfully to research and industry
              projects while constantly learning and growing in the field of
              technology. I am eager to explore cutting-edge technologies and
              apply them to solve real-world problems, particularly in the
              domains of Computer Vision, NLP, and AI-driven applications.
            </p>
            <div
              style={{
                position: "absolute",
                top: -20,
                right: -20,
                width: 100,
                height: 100,
                borderRadius: "50%",
                background: "rgba(0,212,255,0.06)",
                filter: "blur(20px)",
              }}
            />
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
