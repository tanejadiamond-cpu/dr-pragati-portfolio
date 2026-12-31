import {
  Mail,
  MapPin,
  ArrowUpRight,
  GraduationCap,
  Phone,
  ContactRound,
  Building2,
} from "lucide-react";

export default function Contact() {
  return (
    <>
      <section className="contact-section" id="contact">
        <div className="container">

          <div className="contact-box">

            {/* LEFT SIDE */}

            <div className="contact-content">

              <span className="section-label">
                PROFESSIONAL ENQUIRIES
              </span>

              <h2>
                Connect to<br />
                <span>Dr. Pragati Gakhar</span>
              </h2>

              <p>
                For academic collaborations, research discussions, and
                professional enquiries, get in touch.
              </p>

              <div className="contact-details">

                <div>
                  <MapPin size={20} />
                  <span>Jaipur, Rajasthan, India</span>
                </div>

                <div>
                  <GraduationCap size={20} />
                  <span>
                    Assistant Professor · Interventional Radiology
                  </span>
                </div>

                <div>
                  <Building2 size={20} />
                  <span>
                    Sawai Man Singh Medical College, Jaipur, Rajasthan
                  </span>
                </div>

              </div>
            </div>

            {/* RIGHT SIDE */}

            <div className="contact-action">

              <h3>Get in Touch</h3>

              <div className="contact-info-list">

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=pragatigakhar%40gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail size={19} />
                  <div>
                    <small>EMAIL</small>
                  </div>
                  <ArrowUpRight size={17} />
                </a>

                <a href="tel:+919610810847">
                  <Phone size={19} />
                  <div>
                    <small>PHONE</small>
                  </div>
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/pragati-gakher-298808158/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ContactRound size={19} />
                  <div>
                    <small>LINKEDIN</small>
                  </div>
                  <ArrowUpRight size={17} />
                </a>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container">

          <div className="footer-main">

            <div className="footer-brand">
              <a href="#home" className="logo">
                <span className="logo-main">
                  DR. PRAGATI
                </span>
                <span className="logo-sub">
                  GAKHAR PARASHAR
                </span>
              </a>

              <p>
                Assistant Professor
                <br />
                Interventional Radiology
              </p>
            </div>

            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#expertise">Expertise</a>
              <a href="#research">Research</a>
              <a href="#contact">Contact</a>
            </div>

            <a href="#home" className="back-top">
              Back to Top <ArrowUpRight size={17} />
            </a>

          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Dr. Pragati Gakhar Parashar.
              All rights reserved.
            </span>

            <span>Professional Academic Portfolio</span>
          </div>

        </div>
      </footer>
    </>
  );
}
