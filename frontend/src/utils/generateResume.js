import { jsPDF } from "jspdf";

const resume = {
  name: "OMPAL SINGH",
  title: "SOFTWARE DEVELOPER | DATA ANALYST | AI ENTHUSIAST",
  summary:
    "Computer Science Engineering student specializing in Artificial Intelligence and Data Science, with practical experience in full-stack development, REST APIs, database systems, data analytics, Power BI, and machine learning concepts. Builds responsive applications and converts complex data into clear, actionable insights.",
  email: "singhompal3313@gmail.com",
  phone: "+91 6260233865",
  location: "Satna, Madhya Pradesh, India",
  github: "github.com/ompalsingh1",
  linkedin: "linkedin.com/in/ompal-singh-9b9965368",
  portfolio: "ompalsingh.vercel.app",
  education: "B.Tech, Computer Science Engineering (AI & Data Science)",
  institution: "AKS University, Satna",
  educationPeriod: "2023 - 2027",
  skills: {
    "Languages": "Python, JavaScript, SQL",
    "Web": "React.js, Node.js, Express.js, HTML, CSS, Tailwind CSS",
    "Data": "Power BI, Microsoft Excel, Pandas, NumPy, Matplotlib",
    "Database": "MongoDB, Mongoose",
    "Concepts": "REST APIs, JWT, Data Visualization, Machine Learning, NLP",
  },
  experience: [
    {
      role: "Backend Developer Intern",
      organization: "Dream Filler Software Solution Pvt. Ltd.",
      period: "Nov 2025 - Dec 2025",
      bullets: [
        "Developed backend workflows using Node.js and Express.js.",
        "Built REST API and MongoDB operations with Mongoose.",
      ],
    },
    {
      role: "Artificial Intelligence Intern",
      organization: "NoviTech R&D Private Limited",
      period: "Jan 2026 - Feb 2026",
      bullets: [
        "Applied Python and machine learning fundamentals to AI use cases.",
        "Studied NLP, data preprocessing, and real-world AI applications.",
      ],
    },
    {
      role: "Data Analyst Intern",
      organization: "NoviTech R&D Private Limited",
      period: "Mar 2026 - Apr 2026",
      bullets: [
        "Analyzed and cleaned datasets to identify trends and patterns.",
        "Created visual summaries to communicate data-driven insights.",
      ],
    },
    {
      role: "Power BI Intern",
      organization: "NoviTech R&D Private Limited",
      period: "Mar 2026 - Apr 2026",
      bullets: [
        "Designed interactive dashboards using Power BI and Power Query.",
        "Worked with data modeling and DAX calculations.",
      ],
    },
  ],
  projects: [
    {
      name: "Unimate AI",
      subtitle: "Intelligent University Assistant",
      detail:
        "Full-stack AI platform providing academic resources, previous-year papers, role-based authentication, and an academic chatbot.",
      technologies: "React.js, Node.js, Express.js, MongoDB, JWT",
      github: "https://github.com/ompalsingh1/AKSUnimate-AI",
      live: "",
    },
    {
      name: "Shubh Microfinance & Enterprises",
      subtitle: "Loan and Repayment Management",
      detail:
        "Responsive management system for customers, employees, installments, repayments, documents, and role-based dashboards.",
      technologies: "React.js, Node.js, Express.js, MongoDB",
      github: "https://github.com/ompalsingh1/SHUBH-MicroFinance-Enterprises",
      live: "https://shubh-micro-finance-enterprises.vercel.app",
    },
    {
      name: "Friday Assistant",
      subtitle: "Voice-Controlled Python Assistant",
      detail:
        "Desktop voice assistant for music playback, website automation, speech interaction, and system control.",
      technologies: "Python, SpeechRecognition, pyttsx3, pywhatkit",
      github: "https://github.com/ompalsingh1/Friday-Assistant",
      live: "",
    },
  ],
};

export function generateResume() {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const margin = 13;
  const contentWidth = width - margin * 2;
  let y = 14;

  const colors = {
    navy: [15, 23, 42],
    blue: [37, 99, 235],
    slate: [71, 85, 105],
    light: [226, 232, 240],
  };

  const ensureSpace = (needed) => {
    if (y + needed > height - 12) {
      doc.addPage();
      y = 14;
    }
  };

  const sectionTitle = (title) => {
    ensureSpace(11);
    doc.setTextColor(...colors.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(title.toUpperCase(), margin, y + 2);
    doc.setDrawColor(...colors.blue);
    doc.setLineWidth(0.55);
    doc.line(margin, y + 5.2, width - margin, y + 5.2);
    y += 9;
  };

  const writeText = (text, size = 8.5, style = "normal", color = colors.navy, indent = 0) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    ensureSpace(lines.length * (size * 0.38) + 1);
    doc.text(lines, margin + indent, y);
    y += lines.length * (size * 0.38) + 1.5;
  };

  // Header
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin - 3, 8, contentWidth + 6, 31, 2, 2, "F");
  y = 15;

  doc.setTextColor(...colors.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(23);
  doc.text(resume.name, margin, y);
  y += 7;

  doc.setTextColor(...colors.blue);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text(resume.title, margin, y);
  y += 5;

  doc.setTextColor(...colors.slate);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...colors.blue);
  doc.textWithLink(resume.email, margin, y, {
    url: `mailto:${resume.email}`,
  });
  let contactX = margin + doc.getTextWidth(resume.email) + 4;
  doc.setTextColor(...colors.slate);
  doc.text("|", contactX, y);
  contactX += doc.getTextWidth("|") + 4;
  doc.text(resume.phone, contactX, y);
  contactX += doc.getTextWidth(resume.phone) + 4;
  doc.text("|", contactX, y);
  contactX += doc.getTextWidth("|") + 4;
  doc.text(resume.location, contactX, y);
  y += 4;

  let linkX = margin;
  doc.setTextColor(...colors.blue);
  doc.textWithLink(resume.github, linkX, y, { url: "https://github.com/ompalsingh1" });
  linkX += doc.getTextWidth(resume.github) + 4;
  doc.setTextColor(...colors.slate);
  doc.text("|", linkX, y);
  linkX += doc.getTextWidth("|") + 4;
  doc.setTextColor(...colors.blue);
  doc.textWithLink(resume.linkedin, linkX, y, {
    url: "https://www.linkedin.com/in/ompal-singh-9b9965368/",
  });
  linkX += doc.getTextWidth(resume.linkedin) + 4;
  doc.setTextColor(...colors.slate);
  doc.text("|", linkX, y);
  linkX += doc.getTextWidth("|") + 4;
  doc.setTextColor(...colors.blue);
  doc.textWithLink(resume.portfolio, linkX, y, {
    url: "https://ompalsingh.vercel.app",
  });
  y += 10;

  sectionTitle("Professional Summary");
  writeText(resume.summary);

  sectionTitle("Education");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...colors.navy);
  doc.text(resume.education, margin, y);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...colors.slate);
  doc.text(resume.educationPeriod, width - margin, y, { align: "right" });
  y += 4;
  writeText(resume.institution, 8.5);

  sectionTitle("Technical Skills");
  Object.entries(resume.skills).forEach(([category, skills]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...colors.navy);
    doc.text(`${category}:`, margin, y);
    const categoryWidth = doc.getTextWidth(`${category}:`) + 3;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...colors.slate);
    const lines = doc.splitTextToSize(skills, contentWidth - categoryWidth);
    doc.text(lines, margin + categoryWidth, y);
    y += lines.length * 3.2 + 1.5;
  });

  sectionTitle("Professional Experience");
  resume.experience.forEach((item) => {
    ensureSpace(13);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...colors.navy);
    doc.text(item.role, margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...colors.slate);
    doc.setFontSize(8);
    doc.text(item.period, width - margin, y, { align: "right" });
    y += 4;
    doc.setTextColor(...colors.blue);
    doc.text(item.organization, margin, y);
    y += 3.8;

    item.bullets.forEach((bullet) => {
      doc.setFillColor(...colors.blue);
      doc.circle(margin + 1, y - 0.8, 0.45, "F");
      doc.setTextColor(...colors.slate);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      const lines = doc.splitTextToSize(bullet, contentWidth - 5);
      doc.text(lines, margin + 4, y);
      y += lines.length * 3.2 + 1;
    });
    y += 1;
  });

  sectionTitle("Selected Projects");
  resume.projects.forEach((item) => {
    ensureSpace(15);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...colors.navy);
    doc.text(`${item.name} | ${item.subtitle}`, margin, y);
    y += 3.8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...colors.slate);
    const detailLines = doc.splitTextToSize(item.detail, contentWidth);
    doc.text(detailLines, margin, y);
    y += detailLines.length * 3.2 + 1;

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...colors.blue);
    doc.text("Technologies:", margin, y);
    const techX = margin + doc.getTextWidth("Technologies:");
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...colors.slate);
    doc.text(item.technologies, techX + 2, y);
    y += 5;

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...colors.blue);
    doc.text("GitHub:", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...colors.blue);
    doc.textWithLink("View repository", margin + doc.getTextWidth("GitHub:") + 2, y, {
      url: item.github,
    });

    if (item.live) {
      const liveX = margin + 46;
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...colors.blue);
      doc.text("Live:", liveX, y);
      doc.setFont("helvetica", "normal");
      doc.textWithLink("View live project", liveX + doc.getTextWidth("Live:") + 2, y, {
        url: item.live,
      });
    }
    y += 5;
  });

  doc.setDrawColor(...colors.light);
  doc.setLineWidth(0.25);
  doc.line(margin, height - 10, width - margin, height - 10);
  doc.setTextColor(...colors.slate);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.text(`${resume.name} | Curriculum Vitae`, margin, height - 6);
  doc.text("1", width - margin, height - 6, { align: "right" });

  doc.save("Ompal-Singh-CV.pdf");
}
