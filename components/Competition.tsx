export function Competition() {
  return (
    <section id="hackcode" className="section-pad">
      <div className="container">
        <div className="hackcode-split">
          <div>
            <div className="section-eyebrow">Mission</div>
            <h2 className="section-title">
              Built to Discover.
              <br />
              Designed to Develop.
            </h2>
            <p className="section-lead">
              Hack-Code is a Capture the Flag (CTF) style competition open to individuals and
              teams worldwide. All activities take place in a fully sandboxed, legal environment —
              no real systems are ever targeted.
            </p>
            <div className="venue-badge">
              <span className="dot"></span>
              <span>Live Event — October 8–10, 2026 // Kumasi, Ghana</span>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <p
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: '0.72rem',
                  color: 'var(--green)',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}
              >
                // Our Vision
              </p>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.92rem', lineHeight: '1.8' }}>
                Attract 500+ participants from 30+ countries. Deploy industry-authored challenges
                reflecting real threat scenarios. Facilitate 20+ direct introductions between top
                performers and hiring partners — turning competition results into real professional
                outcomes.
              </p>
            </div>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.72rem',
                color: 'var(--green)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '1.5rem',
              }}
            >
              // Three Core Goals
            </p>
            <ul className="goals-list">
              <li>
                <span className="goal-num">01</span>
                <div className="goal-text">
                  <h4>Advance Cybersecurity Talent</h4>
                  <p>
                    Surface skilled individuals who might otherwise go unnoticed, giving them a
                    credible stage to prove their abilities to employers and the wider industry.
                  </p>
                </div>
              </li>
              <li>
                <span className="goal-num">02</span>
                <div className="goal-text">
                  <h4>Promote Ethical Hacking Culture</h4>
                  <p>
                    Normalize the idea that hacking skills, when guided by ethics and
                    responsibility, are a force for good — protecting systems, users, and
                    organizations.
                  </p>
                </div>
              </li>
              <li>
                <span className="goal-num">03</span>
                <div className="goal-text">
                  <h4>Bridge Skills to Opportunity</h4>
                  <p>
                    Connect top performers directly with partner companies, internships, and
                    career pathways — turning competition results into real professional outcomes.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
