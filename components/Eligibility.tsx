export function Eligibility() {
  const canApply = [
    'Individual participants welcome — solo entries fully supported',
    'Teams of up to 4 members',
    'Start-ups not less than one year old',
    'Participants must be 16 years or older',
    'Those under 18 require parental or guardian consent',
    'Any experience level — beginner tracks available',
  ];

  const rules = [
    'All hacking must occur strictly within the provided CTF environment',
    'Attacking external systems is grounds for immediate disqualification',
    'Sharing flags or solutions with other teams is prohibited',
    'Automated mass brute-force tools against platform infrastructure not permitted',
    'Judges\' decisions on scoring and disputes are final',
    '100% sandboxed — no real systems ever targeted',
  ];

  return (
    <section id="eligibility" className="section-pad">
      <div className="container">
        <div className="section-eyebrow">Eligibility & Rules</div>
        <h2 className="section-title">Who Should Apply?</h2>
        <p className="section-lead">
          We welcome applicants from all backgrounds — students, professionals, self-taught
          hackers, and career changers. You don't need a degree, just curiosity and a commitment
          to ethical conduct.
        </p>
        <div className="rules-grid">
          <div>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.7rem',
                color: 'var(--green)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              // Who Can Apply
            </p>
            <ul className="rules-list">
              {canApply.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.7rem',
                color: 'var(--green)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              // Competition Rules
            </p>
            <ul className="rules-list">
              {rules.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
