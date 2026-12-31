
import {
  GraduationCap,
  Building2,
  Award,
  BookOpen,
} from "lucide-react";

const career = [
  {
    period: "PRESENT",
    title: "Assistant Professor",
    institution: "Medical Institution, Jaipur",
    description:
      "Currently serving in an academic faculty position in Jaipur.",
    current: true,
  },
  {
    period: "2024 – 2026",
    title: "Consultant Interventional Radiologist",
    institution: "Mittal Hospital & Research Centre, Ajmer",
    description:
      "Clinical care as a consultant in interventional radiology.",
  },
  {
    period: "2023 – 2024",
    title: "Fellowship in Vascular and Interventional Radiology",
    institution: "Max Super Speciality Hospital, Saket, New Delhi",
    description:
      "Specialized fellowship training in vascular and interventional radiology.",
  },
  {
    period: "2022 – 2023",
    title: "Senior Resident",
    institution: "SMS Medical College, Jaipur",
    description:
      "Clinical and academic experience in Radiodiagnosis.",
  },
  {
    period: "2019 – 2022",
    title: "MD Radiodiagnosis",
    institution: "SMS Medical College, Jaipur",
    description:
      "Postgraduate medical training in Radiodiagnosis.",
  },
];

const education = [
  {
    degree: "MBBS",
    institution: "SMS Medical College, Jaipur",
  },
  {
    degree: "MD Radiodiagnosis",
    institution: "SMS Medical College, Jaipur",
  },
  {
    degree: "Fellowship in Vascular and Interventional Radiology",
    institution: "Max Super Speciality Hospital, Saket, New Delhi",
  },
];

export default function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="container">

        <div className="journey-heading">
          <span className="section-label">
            THE PROFESSIONAL JOURNEY
          </span>

          <h2>
            Education, Experience &<br />
            <span>Academic Excellence.</span>
          </h2>

          <p>
            A professional journey shaped by medical education,
            specialized training and academic experience.
          </p>
        </div>

        <div className="journey-layout">

          <div className="timeline-column">
            <h3>
              <Building2 size={22} />
              Professional Experience
            </h3>

            <div className="timeline">
              {career.map((item, index) => (
                <div className="timeline-item" key={index}>

                  <div className="timeline-marker" />

                  <div className="timeline-content">

                    <span className="timeline-period">
                      {item.period}
                    </span>

                    <h4>{item.title}</h4>

                    <h5>{item.institution}</h5>

                    <p>{item.description}</p>

                    {item.current && (
                      <span className="current-badge">
                        Current Position
                      </span>
                    )}

                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="education-column">

            <h3>
              <GraduationCap size={23} />
              Academic Qualifications
            </h3>

            <div className="education-cards">
              {education.map((item) => (
                <div className="education-card" key={item.degree}>

                  <div className="education-icon">
                    <BookOpen size={22} />
                  </div>

                  <div>
                    <h4>{item.degree}</h4>
                    <p>{item.institution}</p>
                  </div>

                </div>
              ))}
            </div>

            <div className="gold-medal-card">
              <Award size={30} />

              <div>
                <span>ACADEMIC DISTINCTION</span>
                <h4>Gold Medalist</h4>
                <p>
                  Recognizing academic excellence in medical education.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
