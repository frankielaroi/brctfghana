export function RegisterCTA() {
  return (
    <section id="register">
      <div className="register-inner">
        <h2>Ready to Hack?</h2>
        <p>
          Join 500 of the sharpest minds in cybersecurity. Prove your skills. Unlock your
          future. Registration opens July 1, 2026.
        </p>
        <div className="register-types">
          <span className="reg-type">Individual</span>
          <span className="reg-type">Team (up to 4)</span>
          <span className="reg-type">Start-up</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn-primary" href="#">
            Apply Now
          </a>
          <a className="btn-secondary" href="#summit">
            Cyber Summit Tickets
          </a>
        </div>
      </div>
    </section>
  );
}
