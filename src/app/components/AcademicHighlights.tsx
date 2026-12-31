const awards = [
  {
    title: "Gold Medalist – MBBS",
    description:
      "Academic distinction during Bachelor of Medicine and Bachelor of Surgery.",
    year: "MBBS",
  },
];

export default function AcademicHighlights() {
  return (
    <section className="academic-section" id="awards">
      <div className="container">

        <div className="academic-heading">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            RECOGNITION & ACHIEVEMENTS
            <span className="eyebrow-line" />
          </div>

          <h2>Awards & Achievements</h2>

          <p>
            Recognizing academic excellence and
            professional accomplishments.
          </p>
        </div>

        <div className="awards-list">
          {awards.map((award) => (
            <article className="award-item" key={award.title}>
              <span className="award-star">✦</span>

              <div>
                <h3>{award.title}</h3>
                <p>{award.description}</p>
              </div>

              <span className="award-year">{award.year}</span>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
