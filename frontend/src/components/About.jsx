
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me</span></h2>
          <div className="heading-line"></div>
        </div>

        <div className="about-content">

          {/* Photo placeholder */}
          <div className="about-image-wrapper">
            <div className="about-image">
              <div className="photo-placeholder">
                <img src = "" alt="Profile" />
              </div>
            </div>
          </div>

          {/* About text */}
          <div className="about-text">
            <h3>
              Hello! I'm <span>Ompal Singh</span>
            </h3>

            <h4>
              A Multidisciplinary Technology Enthusiast
            </h4>

            <p>
              I'm a Computer Science Engineering student specializing in
              Artificial Intelligence and Data Science at AKS University,
              Satna. I'm passionate about exploring technology and building
              solutions that solve real-world problems.
            </p>

            <p>
              My interests span across Software Development, Data Analytics,
              Artificial Intelligence, and Machine Learning. I enjoy learning
              new technologies, experimenting with ideas, and turning concepts
              into practical projects.
            </p>

            <p>
              I'm continuously working on improving my technical skills
              through hands-on projects and practical experience, while
              preparing for opportunities where I can learn, contribute,
              and grow as a technology professional.
            </p>

            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">EDUCATION</span>
                <span>B.Tech in CSE (AI & DS)</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">UNIVERSITY</span>
                <span>AKS University, Satna</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">GRADUATION</span>
                <span>Expected 2027</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">FOCUS AREAS</span>
                <span>Development · Analytics · AI · ML</span>
              </div>
            </div>

            <a
              href="#contact"
              className="about-contact-btn"
            >
              Let's Connect <span>↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
