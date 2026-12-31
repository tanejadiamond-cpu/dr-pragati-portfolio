import Image from "next/image";
import { GraduationCap, Award, Microscope } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="section-heading">
          <h2>About Dr. Pragati</h2>
          <p>
            A journey dedicated to medical excellence,
            innovation and patient-centred care.
          </p>
        </div>

        <div className="about-grid">

          <div className="about-visual">
            <Image
              src="/images/interventional-radiology.webp.jpeg"
              alt="Interventional radiology clinical environment"
              fill
              className="about-clinical-image"
            />

        </div>

          <div className="about-content">

            <span className="about-subtitle">
              INTERVENTIONAL RADIOLOGY
            </span>

            <h3>
              Combining Clinical Expertise
              With Image-Guided Innovation.
            </h3>

            <p>
              Dr. Pragati Gakher Parashar is a Gold Medalist
              and Assistant Professor with qualifications in
              MBBS and MD Radiodiagnosis, along with specialized
              fellowship training in Vascular and Interventional
              Radiology.
            </p>

            <p>
              Her professional background includes clinical
              experience at leading medical institutions and
              specialized training in minimally invasive,
              image-guided procedures.
            </p>

            <div className="about-highlights">

              <div className="highlight">
                <GraduationCap size={25} />
                <div>
                  <strong>Medical Education</strong>
                  <span>MBBS · MD Radiodiagnosis</span>
                </div>
              </div>

              <div className="highlight achievement-highlight">
                <Award size={25} />
                <div>
                  <strong>Academic Excellence</strong>
                  <span>Gold Medalist</span>
                </div>
              </div>

              <div className="highlight">
                <Microscope size={25} />
                <div>
                  <strong>Specialized Training</strong>
                  <span>Fellowship in Vascular and Interventional Radiology</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
