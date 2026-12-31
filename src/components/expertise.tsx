const expertiseAreas = [
  {
    number: "01",
    title: "Vascular Interventions",
    description:
      "Image-guided procedures involving blood vessels, including vascular access, vascular line placements and management of vascular malformations.",
  },
  {
    number: "02",
    title: "Embolization Procedures",
    description:
      "Minimally invasive techniques for managing selected vascular conditions, including angioembolization, varicocele embolization and prostatic artery embolization.",
  },
  {
    number: "03",
    title: "Image-Guided Biopsies",
    description:
      "Diagnostic procedures guided by advanced medical imaging, including ultrasound-guided and CT-guided biopsies, and Fine Needle Aspiration Cytology (FNAC).",
  },
  {
    number: "04",
    title: "Hepatobiliary Interventions",
    description:
      "Image-guided interventions involving the liver and biliary system, such as percutaneous transhepatic biliary drainage (PTBD) and common bile duct (CBD) stenting.",
  },
  {
    number: "05",
    title: "Oncology Interventions",
    description:
      "Image-guided minimally invasive procedures in tumour management, including TACE, TARE, radiofrequency ablation and microwave ablation.",
  },
  {
    number: "06",
    title: "Neuro-Interventions",
    description:
      "Specialized image-guided procedures for neurovascular conditions, including acute stroke interventions.",
  },
];

export default function Expertise() {
  return (
    <section className="expertise-section" id="expertise">
      <div className="container">

        <div className="expertise-heading">

          <div className="eyebrow">
            <span className="eyebrow-line" />
            AREAS OF SPECIALIZATION
            <span className="eyebrow-line" />
          </div>

          <h2>Clinical Expertise</h2>

          <p>
            Specialized image-guided diagnostic and therapeutic
            procedures in interventional radiology.
          </p>

        </div>

        <div className="expertise-grid">
          {expertiseAreas.map((area) => (
            <article
              className="expertise-item"
              key={area.number}
            >
              <div className="expertise-number">
                {area.number}
              </div>

              <div className="expertise-content">
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
