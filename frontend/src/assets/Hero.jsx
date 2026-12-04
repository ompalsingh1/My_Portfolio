
import { useEffect, useState } from "react";
import "./Hero.css";

const roles = [
  "Software Developer",
  "Data Analyst",
  "Artificial Intelligence Enthusiast",
  "Machine Learning Enthusiast",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && displayedText === currentRole) {
      delay = 1600;
    }

    if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setIsDeleting(true);
      } else {
        setDisplayedText(
          currentRole.substring(
            0,
            displayedText.length + (isDeleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="hero-availability">
            <span className="availability-dot"></span>
            Exploring Opportunities
          </div>

          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1 className="hero-name">
            Ompal <span>Singh.</span>
          </h1>

          <div className="hero-professional-title">
            <span className="title-prefix">I'm a</span>
            <span className="typing-role">
              {displayedText}
            </span>
            <span className="typing-cursor">|</span>
          </div>

          <h2 className="hero-tagline">
            Exploring Technology.
            <br />
            <span>Building What's Next.</span>
          </h2>

          <p className="hero-description">
            I'm a Computer Science student passionate about
            software development, data analytics, artificial
            intelligence and machine learning. I enjoy
            building applications, working with data and
            exploring intelligent technology solutions.
          </p>

          {/* SPECIALIZATION TAGS */}
          <div className="hero-specializations">
            <span>Development</span>
            <span>Data Analytics</span>
            <span>Artificial Intelligence</span>
            <span>Machine Learning</span>
          </div>

          {/* ACTION BUTTONS */}
          <div className="hero-buttons">
            <a href="#projects" className="hero-btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="hero-btn-secondary">
              Get In Touch
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            <span>Find me on</span>

            <a
              href="https://github.com/ompalsingh1"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          

            <span className="social-divider">/</span>

            <a
              href="https://www.linkedin.com/in/ompal-singh-9b9965368/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <span className="social-divider">/</span>

            <a href="#contact">
              Contact ↗
            </a>
          </div>

        </div>

        {/* RIGHT PROFILE VISUAL */}
        <div className="hero-visual">

          <div className="hero-glow"></div>

          <div className="hero-profile-card">

            <div className="profile-card-top">
              <span>PROFILE / 001</span>
              <span className="profile-status">
                <i></i> EXPLORING
              </span>
            </div>

            <div className="profile-avatar">
              <span>OS</span>
            </div>

            <h3>Ompal Singh</h3>

            <p className="profile-role">
              Multidisciplinary Technology Enthusiast
            </p>

            <div className="profile-line"></div>

            <p className="profile-tech-title">
              AREAS OF INTEREST
            </p>

            <div className="profile-domains">

              <div className="domain-item">
                <span className="domain-number">01</span>
                <span>Software Development</span>
                <span className="domain-arrow">↗</span>
              </div>

              <div className="domain-item">
                <span className="domain-number">02</span>
                <span>Data Analytics</span>
                <span className="domain-arrow">↗</span>
              </div>

              <div className="domain-item">
                <span className="domain-number">03</span>
                <span>Artificial Intelligence</span>
                <span className="domain-arrow">↗</span>
              </div>

              <div className="domain-item">
                <span className="domain-number">04</span>
                <span>Machine Learning</span>
                <span className="domain-arrow">↗</span>
              </div>

            </div>

            <div className="profile-card-footer">
              <span>Curiosity drives innovation.</span>
              <span>OS © 2026</span>
            </div>

          </div>

          
        </div>

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="hero-bottom">

        <div>
          <strong>B.Tech CSE</strong>
          <span>AI & Data Science</span>
        </div>

        <div>
          <strong>AKS University</strong>
          <span>Satna, Madhya Pradesh</span>
        </div>

        <div>
          <strong>2027</strong>
          <span>Expected Graduation</span>
        </div>

        <a href="#about" className="scroll-indicator">
          Scroll to explore ↓
        </a>

      </div>

    </section>
  );
}
