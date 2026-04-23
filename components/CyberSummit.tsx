export function CyberSummit() {
  const highlights = [
    {
      title: 'Keynote Sessions',
      desc: 'Three headline keynotes from industry-leading voices, setting the strategic agenda for cybersecurity in 2026.',
    },
    {
      title: 'Hands-On Workshops',
      desc: 'Full-day and half-day technical workshops with limited seats, covering red teaming to secure code review.',
    },
    {
      title: 'Live CTF Arena',
      desc: 'A dedicated on-site Capture the Flag arena running throughout the conference, open to all registered attendees.',
    },
    {
      title: 'Networking Events',
      desc: 'Welcome reception, roundtable lunches, and a closing dinner. Connect with hiring organisations actively recruiting.',
    },
  ];

  return (
    <section id="summit" className="section-pad">
      <div className="container">
        <div className="section-eyebrow">Cyber Summit 2026</div>
        <h2 className="section-title">Defending the Digital Frontier</h2>
        <p className="section-lead">
          The definitive gathering for cybersecurity professionals, researchers, and leaders.
          Three days of deep-dive sessions, live demonstrations, and conversations that shape the
          future of digital defence.
        </p>

        <div className="summit-header">
          <div>
            <p
              style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: '1.1rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '0.5rem',
              }}
            >
              CYBER SUMMIT 2026
            </p>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.75rem',
                color: 'var(--green)',
                letterSpacing: '2px',
              }}
            >
              GREAT HALL AUDITORIUM, KNUST // KUMASI, GHANA
            </p>
            <p
              style={{
                color: 'var(--text-dim)',
                fontSize: '0.88rem',
                marginTop: '1rem',
                maxWidth: '480px',
              }}
            >
              Now in its fifth year, Cyber Summit has grown into one of the most anticipated
              events on Africa's cybersecurity calendar. 2026's theme: securing a world of
              intelligent, interconnected systems.
            </p>
          </div>
          <div className="summit-meta-grid">
            <div className="summit-meta-item">
              <span className="summit-meta-val">3</span>
              <span className="summit-meta-lbl">Days</span>
            </div>
            <div className="summit-meta-item">
              <span className="summit-meta-val">60+</span>
              <span className="summit-meta-lbl">Sessions</span>
            </div>
            <div className="summit-meta-item">
              <span className="summit-meta-val">40+</span>
              <span className="summit-meta-lbl">Speakers</span>
            </div>
            <div className="summit-meta-item">
              <span className="summit-meta-val">2K+</span>
              <span className="summit-meta-lbl">Attendees</span>
            </div>
            <div className="summit-meta-item">
              <span className="summit-meta-val">25+</span>
              <span className="summit-meta-lbl">Countries</span>
            </div>
          </div>
        </div>

        <div className="summit-highlights">
          {highlights.map((item, idx) => (
            <div key={idx} className="summit-hl">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
