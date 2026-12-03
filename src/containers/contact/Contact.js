import React, { useRef, useEffect } from "react";
import { contactInfo, socialMediaLinks } from "../../portfolio";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) obs.observe(ref.current);

    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" className="section-wrapper contact-section">
      <div className="container">
        <div className="contact-inner fade-up" ref={ref}>

          {/* Left Side */}
          <div className="contact-left">

            <span className="section-tag">{"// reach_out"}</span>

            <h2 className="section-title">
              {contactInfo.title}
            </h2>

            <p
              className="section-subtitle"
              style={{ maxWidth: "52ch" }}
            >
              {contactInfo.subtitle}
            </p>

            <a
              href={`mailto:${contactInfo.email_address}`}
              className="btn-primary contact-email-btn"
            >
              <FaEnvelope />
              <span>Say Hello</span>
            </a>

            <div className="contact-links">

              {socialMediaLinks.github && <a
                href={socialMediaLinks.github}
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <FaGithub className="cc-icon" />

                <div>
                  <div className="cc-label">GitHub</div>
                  <div className="cc-value">
                    GitHub profile
                  </div>
                </div>
              </a>}

              <a
                href={socialMediaLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <FaLinkedin className="cc-icon" />

                <div>
                  <div className="cc-label">LinkedIn</div>
                  <div className="cc-value">
                    Gaurav Bhandari
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${contactInfo.email_address}`}
                className="contact-card"
              >
                <FaEnvelope className="cc-icon" />

                <div>
                  <div className="cc-label">Email</div>
                  <div className="cc-value">
                    {contactInfo.email_address}
                  </div>
                </div>
              </a>

              <a href="tel:+919557671468" className="contact-card">
                <FaPhone className="cc-icon" />
                <div>
                  <div className="cc-label">Phone</div>
                  <div className="cc-value">{contactInfo.number}</div>
                </div>
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="contact-right">

            <div className="contact-photo contact-initials" aria-label="Gaurav Bhandari">
              GB
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
