type JournalPaper = {
  year: string;
  type: string;
  title: string;
  authors: string;
  journal: string;
  detail?: string;
  doi?: string;
  url?: string;
};

const journalPapers: JournalPaper[] = [
  {
    year: "2020",
    type: "ORIGINAL RESEARCH",
    title: "Establishing Fetal Weight Standards in North Indian Population",
    authors: "Mukesh Mittal, Agrima Bansal, Pragati Gakher",
    journal: "International Journal of Science and Research",
    detail: "Volume 9, Issue 8 · Pages 727–731",
    doi: "10.21275/SR20807114723",
    url: "https://doi.org/10.21275/SR20807114723",
  },
  {
    year: "2022",
    type: "ORIGINAL RESEARCH",
    title: "Diagnosing Non-Osseous Causes of Wrist Pain – Role of High Resolution Ultrasonography",
    authors: "Pragati Gakher, Usha Jaipal, Kuldeep Mendiratta, Shubham Solanki",
    journal: "International Journal of Scientific Research",
    detail: "Volume 11, Issue 1 · January 2022",
    doi: "10.36106/ijsr/8612559",
    url: "https://doi.org/10.36106/ijsr/8612559",
  },
  {
    year: "2022",
    type: "ORIGINAL RESEARCH",
    title: "Role of MRI in Characterization of Bone Tumors Assuming Histopathology as Gold Standard",
    authors: "Shubham Solanki, Chaturbhuj Prasad Swarnkar, Kuldeep Mendiratta, Pragati Gakher",
    journal: "International Journal of Scientific Research",
    detail: "Volume 11, Issue 1 · Pages 26–27",
    doi: "10.36106/ijsr/5212351",
    url: "https://doi.org/10.36106/ijsr/5212351",
  },
  {
    year: "2025",
    type: "CASE REPORT",
    title: "Late Onset Hepatic Encephalopathy after Living Donor Liver Transplant: Successful Reversal by Plug Embolization of Shunt—A Report of Two Cases",
    authors: "Shahnawaz Bashir, Dibya Praharaj, Adnan Khan, Subash Gupta, Pragati Gakher",
    journal: "Journal of Clinical Interventional Radiology",
  },
  {
    year: "2026",
    type: "ORIGINAL RESEARCH",
    title: "Nonoverlapping Peritumoral CT Radiomics and Overall Survival in TACE-treated Hepatocellular Carcinoma: An Exploratory Association Study with Selection-aware Internal Validation",
    authors: "Alok Verma, Naman Gupta, Pragati Gakher, Rahul Bhatt, Naresh Kumar Mangalhara, Shashank Sharma, Ayush Khandelwal, Meenu Bagarhatta, Anu Bhandari",
    journal: "Academic Radiology",
  },
];

const caseReports = [
  {
    year: "2021",
    title: "Properties of Finger Pulp Glomus Tumor – High Resolution Ultrasonography and Magnetic Resonance Imaging Findings",
    platform: "EURORAD · Case 17519",
    url: "https://www.eurorad.org/case/17519",
  },
  {
    year: "2021",
    title: "Guyon's Canal Ganglion Cyst: A Rare Cause of Acute Ulnar Nerve Compressive Neuropathy",
    platform: "EURORAD · Case 17291",
    url: "https://eurorad.org/case/17291",
  },
  {
    year: "2022",
    title: "A Rare Case of Post-Traumatic High Flow Priapism",
    platform: "EURORAD · Case 17691",
    url: "https://www.eurorad.org/case/17691",
  },
];

const oralPresentations = [
  "High Resolution Ultrasonography: An Effective Tool in Diagnosis of Ocular Pathologies",
  "Ultrasonography in Patients of Wrist Pain: A First Line and Effective Diagnostic Method",
  "Sonographic Assessment of Neonates and Infants for Suspected Developmental Dysplasia of Hip and Its Association with Risk Factors",
  "Diagnosing Non-Osseous Causes of Wrist Pain: High Resolution Ultrasonography Versus 3T Magnetic Resonance Imaging",
];

const posterPresentations = [
  "Placental Channels Causing Trouble: Story of a Red and a Pale Twin",
  "Fetal Cardiac Rhabdomyoma on Antenatal USG: Marking Postnatal Doom of Tuberous Sclerosis Complex",
  "An Ocular Ultrasonography: Treasures Hidden in a Ball of Fluid",
];

const additionalCases = [
  "Twin Anemia-Polycythemia Sequence: Early Detectable Complication of Monochorionic Twin Gestation",
  "A Case Report on Congenital Mesoblastic Nephroma",
];

export default function Research() {
  return (
    <>
      <section className="research-section" id="research">
        <div className="research-container">
          <div className="research-heading">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              RESEARCH & ACADEMIC CONTRIBUTIONS
              <span className="eyebrow-line" />
            </div>

            <h2>Research & Publications</h2>

            <p>
              Scientific research and clinical case studies in
              diagnostic and interventional radiology.
            </p>
          </div>

          <div className="research-group">
            <div className="research-group-heading">
              <h3>Published Research</h3>
              <span>01 — JOURNAL ARTICLES</span>
            </div>

            {journalPapers.map((paper, index) => (
              <article className="research-entry" key={paper.doi ?? paper.title}>
                <span className="research-index">
                  0{index + 1}
                </span>

                <div className="research-entry-content">
                  <div className="research-meta">
                    {paper.type} · {paper.year}
                  </div>

                  <h4>{paper.title}</h4>

                  <p className="research-authors">
                    {paper.authors}
                  </p>

                  <p className="research-journal">
                    {paper.journal}
                    {paper.detail && ` · ${paper.detail}`}
                  </p>

                  {paper.url && (
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="research-link"
                    >
                      VIEW PUBLICATION ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="research-group">
            <div className="research-group-heading">
              <h3>Clinical Case Studies</h3>
              <span>02 — CASE CONTRIBUTIONS</span>
            </div>

            {caseReports.map((item, index) => (
              <article className="research-entry" key={item.title}>
                <span className="research-index">
                  0{index + 1}
                </span>

                <div className="research-entry-content">
                  <div className="research-meta">
                    CASE REPORT · {item.year}
                  </div>

                  <h4>{item.title}</h4>

                  <p className="research-journal">
                    {item.platform}
                  </p>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="research-link"
                  >
                    VIEW CASE ↗
                  </a>
                </div>
              </article>
            ))}

            <div className="research-pending">
              <p className="research-meta">
                ADDITIONAL PUBLISHED CASE REPORTS
              </p>

              <ul className="research-pending-list">
                {additionalCases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <small>
                Full journal and bibliographic details for these
                published case reports will be added soon.
              </small>
            </div>
          </div>
        </div>
      </section>

      <section
        className="academic-presentations-section"
        id="presentations"
      >
        <div className="research-container">
          <div className="research-heading">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              SCIENTIFIC CONTRIBUTIONS
              <span className="eyebrow-line" />
            </div>

            <h2>Academic Presentations</h2>

            <p>
              Oral papers and scientific posters presented in
              academic forums and medical education.
            </p>
          </div>

          <div className="research-group">
            <div className="research-group-heading">
              <h3>Oral Presentations</h3>
              <span>01 — ACADEMIC PRESENTATIONS</span>
            </div>

            {oralPresentations.map((item, index) => (
              <article className="presentation-entry" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>

          <div className="research-group">
            <div className="research-group-heading">
              <h3>Poster Presentations</h3>
              <span>02 — SCIENTIFIC POSTERS</span>
            </div>

            {posterPresentations.map((item, index) => (
              <article className="presentation-entry" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
