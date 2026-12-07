
import {
  Bot,
  GraduationCap,
  Landmark,
  ExternalLink,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import { useState } from "react";

import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Unimate AI",
    subtitle: "Intelligent University Assistant",
    category: "AI-Powered Web Application",
    skillCategories: ["Software Development", "Artificial Intelligence"],
    description:
      "An intelligent university assistant designed to help students access academic resources, previous year question papers, study materials, and AI-powered academic support from one platform.",
    features: [
      "Student authentication and account management",
      "Branch-wise and subject-wise academic resources",
      "Previous year question papers and study materials",
      "AI chatbot for asking academic questions",
      "Admin dashboard for managing resources",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    icon: GraduationCap,
    github: "https://github.com/ompalsingh1/AKSUnimate-AI",
    live: "",
  },
  {
    number: "02",
    title: "Shubh Microfinance & Enterprises",
    subtitle: "Loan & Repayment Management",
    category: "Full-Stack Web Application",
    skillCategories: ["Software Development"],
    description:
      "A responsive web application designed to manage loan records, employees, customers, installments, and payment tracking through separate owner and employee dashboards.",
    features: [
      "Owner and employee role-based access",
      "Employee and customer management",
      "Customer document and photo uploads",
      "Automatic installment and repayment schedules",
      "Partial payment and payment history tracking",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
    ],
    icon: Landmark,
    github: "https://github.com/ompalsingh1/SHUBH-MicroFinance-Enterprises",
    live: "https://shubh-micro-finance-enterprises.vercel.app",
  },
  {
    number: "03",
    title: "Friday Assistant",
    subtitle: "Voice-Controlled AI Assistant",
    category: "Python Desktop Assistant",
    skillCategories: ["Software Development", "Artificial Intelligence"],
    description:
      "A Python voice assistant that recognizes speech and helps users play music on YouTube, open websites, and control system functions, with system tray integration.",
    features: [
      "Voice recognition",
      "Play music on YouTube",
      "Open websites",
      "System control",
      "System tray integration",
    ],
    technologies: ["Python", "SpeechRecognition", "pyttsx3", "pywhatkit"],
    icon: Bot,
    github: "https://github.com/ompalsingh1/Friday-Assistant",
    live: "",
  },
];

const projectFilters = ["All", "Software Development", "Artificial Intelligence"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.skillCategories.includes(activeFilter),
  );

  return (
    <section className="projects-section">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-label">WHAT I'VE BUILT</span>
          <h2>My <span>Projects</span></h2>
          <p>
            A selection of projects where I turn ideas into
            practical technology solutions.
          </p>
          <div className="projects-heading-line"></div>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by skill category">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`project-filter${activeFilter === filter ? " is-active" : ""}`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <article className="project-card" key={project.number}>

                <div className="project-card-top">
                  <div className="project-icon">
                    <ProjectIcon size={30} />
                  </div>

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-features">
                  <h5>Key Features</h5>

                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-technologies">
                  <h5>
                    <Code2 size={16} />
                    Technologies Used
                  </h5>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-live-link"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>

              </article>
            );
          })}
        </div>

        <div className="more-projects">
          <p>More projects and experiments coming soon.</p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
