export function Prizes() {
  return (
    <section id="prizes" className="section-pad">
      <div className="container">
        <div className="section-eyebrow">Prizes & Rewards</div>
        <h2 className="section-title">Win Big. Go Further.</h2>
        <p className="section-lead">
          Top performers earn prizes, recognition, and direct opportunities with our sponsor
          companies. All finalists receive an official certificate and digital badge.
        </p>
        <div className="prizes-grid">
          <div className="prize-card first">
            <div className="prize-place">First Place</div>
            <span className="prize-rank">🥇 1st</span>
            <div className="prize-amount">Cash Prize + Trophy</div>
            <p className="prize-desc">
              Sponsor internship offer at Huawei Ghana Office and a two-day tour at Huawei HQ in
              China.
            </p>
          </div>
          <div className="prize-card second">
            <div className="prize-place">Second Place</div>
            <span className="prize-rank">🥈 2nd</span>
            <div className="prize-amount">Cash Prize</div>
            <p className="prize-desc">
              An internship at MEST Ghana — one of Africa's premier tech entrepreneurship
              programmes.
            </p>
          </div>
          <div className="prize-card third">
            <div className="prize-place">Third Place</div>
            <span className="prize-rank">🥉 3rd</span>
            <div className="prize-amount">Cash Prize</div>
            <p className="prize-desc">
              Plus full conference passes to Cyber Summit 2026 and networking with industry
              leaders.
            </p>
          </div>
        </div>
        <div style={{ border: '1px solid var(--border)', background: 'var(--bg-card)', padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.7rem',
                color: 'var(--green)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '0.3rem',
              }}
            >
              // Special Awards
            </p>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
              Best Newcomer · Most Creative Exploit — special category awards also up for grabs.
            </p>
          </div>
          <a
            href="#register"
            className="btn-secondary"
            style={{ marginLeft: 'auto', whiteSpace: 'nowrap' }}
          >
            Apply Now
          </a>
        </div>
      </div>
    </section>
  );
}
