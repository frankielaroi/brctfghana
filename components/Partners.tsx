export function Partners() {
  const partners = ['Huawei', 'Ministry of Comms & Tech', 'MTN', 'Inclab', 'Trite', 'MEST'];

  return (
    <section id="partners" className="section-pad">
      <div className="container">
        <div className="section-eyebrow">Partners</div>
        <h2 className="section-title">Those Who Make Us Grow</h2>
        <p className="section-lead" style={{ marginBottom: '2.5rem' }}>
          Our partners share our commitment to advancing cybersecurity talent across Africa.
        </p>
        <div className="partners-grid">
          {partners.map((partner, idx) => (
            <div key={idx} className="partner-tile">
              <span className="partner-name">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
