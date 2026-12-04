
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-label">GET IN TOUCH</span>
          <h2>Let's <span>Connect</span></h2>
          <p>
            Have an opportunity, an idea, or just want to say hello?
            I'd love to hear from you.
          </p>
          <div className="contact-heading-line"></div>
        </div>

        <div className="contact-content">

          {/* Contact information */}
          <div className="contact-info">
            <h3>Let's start a conversation</h3>

            <p className="contact-description">
              I'm always interested in connecting with people,
              exploring new opportunities, and discussing technology.
            </p>

            <div className="contact-details">

              <a
                href="mailto:your-email@example.com"
                className="contact-detail-item"
              >
                <div className="contact-detail-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <span>Email</span>
                  <p>singhompal@3313.com</p>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <span>Location</span>
                  <p>Satna, Madhya Pradesh, India</p>
                </div>
              </div>

            </div>

            <div className="contact-socials">
              <h4>Find me online</h4>

              <div className="social-links">
                <a
                  href="https://github.com/ompalsingh1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <i className="bi bi-github"></i> 
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i> 
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="contact-form-wrapper">
            <h3>Send Me a Message</h3>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message
                <Send size={17} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
