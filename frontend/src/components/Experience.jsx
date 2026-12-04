import { BriefcaseBusiness, CalendarDays, MapPin, Code2 } from "lucide-react";
import "./Experience.css";

const experiences = [
  {
    role: "Backend Developer Intern",
    company: "Dream Filler Software Solution Pvt. Ltd.",
    duration: "November 2025 – December 2025",
    location: "India",
    type: "Internship",
    description:
      "Worked as part of the Node.js backend development team, gaining practical exposure to backend development and application workflows.",
    responsibilities: [
      "Worked with Node.js for backend development.",
      "Gained experience with Express.js and REST API development.",
      "Worked with MongoDB and Mongoose for database operations.",
      "Explored backend authentication and application functionality.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JavaScript",
    ],
    certificate: null,
  },

  {
    role: "Artificial Intelligence Intern",
    company: "NoviTech R&D Private Limited",
    duration: "January 10 – February 10, 2026",
    location: "India",
    type: "Internship",
    description:
      "Successfully completed a one-month internship in Artificial Intelligence, gaining hands-on experience in AI concepts and applications.",
    responsibilities: [
      "Explored fundamental concepts of Artificial Intelligence and its real-world applications.",
      "Learned about machine learning concepts and intelligent systems.",
      "Worked with Python for basic AI-related programming and problem-solving.",
      "Explored data preprocessing and preparation for AI applications.",
      "Studied how AI techniques can be used to solve practical problems.",
    ],
    technologies: [
      "Python",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "NLP",
    ],
    certificate: "/certificates/AI-internship-certificate.pdf",
  },

  {
    role: "Data Analyst",
    company: "NoviTech R&D Private Limited",
    duration: "March 30 – April 30, 2026",
    location: "India",
    type: "Internship",
    description:
      "Successfully completed a one-month internship in Data Analytics, gaining practical exposure to data analysis, data interpretation, and transforming raw data into meaningful insights to support data-driven decision-making.",
    responsibilities: [
      "Performed data analysis to identify trends, patterns, and meaningful insights.",
      "Worked with data cleaning and preprocessing techniques.",
      "Explored data visualization methods to present analytical findings.",
      "Learned to organize, analyze, and interpret datasets.",
      "Developed an understanding of data-driven decision-making.",
    ],
    technologies: [
      "MS Excel",
      "SQL",
      "Python",
      "Data Visualization",
      "Data Analysis",
    ],
    certificate: "/certificates/Data-Analytics-internship-certificate.pdf",
  },

  {
    role: "Power BI Intern",
    company: "NoviTech R&D Private Limited",
    duration: "March 30 – April 21, 2026",
    location: "India",
    type: "Internship",
    description:
      "Successfully completed a 21-day internship in Power BI, gaining practical exposure to business intelligence, data visualization, and creating interactive dashboards to transform data into meaningful insights.",
    responsibilities: [
      "Explored Power BI fundamentals and its business intelligence capabilities.",
      "Learned to import, clean, and transform data using Power Query.",
      "Worked with data visualization techniques to present analytical insights.",
      "Explored interactive dashboards and reports using Power BI.",
      "Learned the basics of data modeling and DAX calculations.",
    ],
    technologies: [
      "Microsoft Power BI",
      "Power Query",
      "DAX",
      "Data Visualization",
      "Data Modeling",
    ],
    certificate: "/certificates/Power-BI-internship-certificate.pdf",
  },

  {
    role: "Data Analytics MasterClass",
    company: "NoviTech R&D Private Limited",
    duration: "March 30 – May 05, 2026",
    location: "India",
    type: "Training",
    description:
      "Successfully completed a 30-day MasterClass in Data Analytics, gaining knowledge of data analysis techniques, data interpretation, data visualization, and extracting meaningful insights from datasets.",
    responsibilities: [
      "Learned fundamental concepts of data analytics and data-driven decision-making.",
      "Explored data cleaning, preprocessing, and data manipulation techniques.",
      "Practiced analyzing datasets to identify trends and patterns.",
      "Explored data visualization techniques to communicate analytical insights.",
      "Developed an understanding of analytical tools and techniques for real-world datasets.",
    ],
    technologies: [
      "Microsoft Excel",
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Data Visualization",
    ],
    certificate: "/certificates/Data-Analytics-Certificate.pdf",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <div className="experience-heading">
          <span className="experience-label">MY PROFESSIONAL JOURNEY</span>
          <h2>
            Work <span>Experience</span>
          </h2>
          <p>
            My practical experience and journey towards becoming a technology
            professional.
          </p>
          <div className="experience-heading-line"></div>
        </div>

        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <div className="experience-item" key={index}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={21} />
              </div>

              <div className="experience-card">
                <div className="experience-top">
                  <div>
                    <span className="experience-type">{experience.type}</span>

                    <h3>{experience.role}</h3>

                    <h4>{experience.company}</h4>
                  </div>

                  <span className="experience-index">0{index + 1}</span>
                </div>

                <div className="experience-meta">
                  <span>
                    <CalendarDays size={15} />
                    {experience.duration}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {experience.location}
                  </span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="responsibilities">
                  <h5>
                    <Code2 size={17} />
                    Key Responsibilities & Learning
                  </h5>

                  <ul>
                    {experience.responsibilities.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-tech">
                  <h5>Technologies</h5>

                  <div className="experience-tags">
                    {experience.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                {experience.certificate && (
                  <a
                    href={experience.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-certificate-btn"
                  >
                    View Certificate ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
