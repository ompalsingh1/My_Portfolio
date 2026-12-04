
import {
  Code2,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Terminal,
  Globe,
  Server,
  FileCode,
  Table,
  BarChart3,
  Cpu,
  Workflow,
} from "lucide-react";

import "./Skills.css";

const skillCategories = [
  {
    title: "Software Development",
    description: "Building responsive applications and backend systems.",
    icon: Code2,
    skills: [
      { name: "HTML", icon: Globe },
      { name: "CSS", icon: FileCode },
      { name: "JavaScript", icon: Terminal },
      { name: "React.js", icon: Code2 },
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Server },
      { name: "MongoDB", icon: Database },
      { name: "Python", icon: Terminal },
    ],
  },
  {
    title: "Data Analytics",
    description: "Working with data to discover insights and patterns.",
    icon: ChartNoAxesCombined,
    skills: [
      { name: "Microsoft Excel", icon: Table },
      { name: "SQL", icon: Database },
      { name: "Python", icon: Terminal },
      { name: "Data Visualization", icon: BarChart3 },
      { name: "Power BI", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "Artificial Intelligence",
    description: "Exploring intelligent systems and AI-powered applications.",
    icon: BrainCircuit,
    skills: [
      { name: "AI Fundamentals", icon: BrainCircuit },
      { name: "Prompt Engineering", icon: Terminal },
      { name: "AI Integration", icon: Cpu },
    ],
  },
  {
    title: "Machine Learning",
    description: "Learning algorithms and data-driven prediction techniques.",
    icon: Cpu,
    skills: [
      { name: "ML Fundamentals", icon: Cpu },
      { name: "Data Preprocessing", icon: Workflow },
      { name: "NumPy", icon: Terminal },
      { name: "Pandas", icon: Database },
      { name: "Matplotlib", icon: BarChart3 },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <span className="section-label">WHAT I WORK WITH</span>
          <h2>My <span>Skills</span></h2>
          <p>
            Technologies and tools I'm learning and using across
            different areas of technology.
          </p>
          <div className="skills-heading-line"></div>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <div className="skill-card" key={category.title}>
                <div className="skill-card-header">
                  <div className="skill-category-icon">
                    <CategoryIcon size={25} />
                  </div>

                  <span className="skill-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{category.title}</h3>
                <p className="skill-description">
                  {category.description}
                </p>

                <div className="skill-list">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div className="skill-item" key={skill.name}>
                        <SkillIcon size={15} />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Skills;
