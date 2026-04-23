export function Hero() {
  return (
    <section id="home">
      <div className="hero-inner">
        <span className="hero-tag">BRCT — Battle Ready Cyber Training // 2026</span>
        <h1 className="hero-title">
          HACK<span className="accent">-</span>CODE
          <br />
          <span style={{ fontSize: '0.5em', letterSpacing: '6px', color: 'var(--text-dim)' }}>
            2026
          </span>
        </h1>
        <p className="hero-subtitle">Where Skills Meet Challenge</p>
        <p className="hero-desc">
          The premier cybersecurity competition for ethical hackers, developers, and security
          researchers. Push your limits, crack the challenges, and compete against the best minds
          in the field.
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-val">$50K</span>
            <span className="hero-stat-label">Prize Pool</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-val">48</span>
            <span className="hero-stat-label">Hours</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-val">500</span>
            <span className="hero-stat-label">Spots</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-val">30+</span>
            <span className="hero-stat-label">Countries</span>
          </div>
        </div>
        <div className="hero-actions">
          <a href="#register" className="btn-primary">
            Register Now
          </a>
          <a href="#hackcode" className="btn-secondary">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
