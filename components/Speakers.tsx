export function Speakers() {
  const speakers = [
    {
      initials: 'HI',
      name: 'Hon. Haruna Iddrisu',
      title: 'Minister for Education, Republic of Ghana',
      badge: 'Keynote',
      image: '/haruna.jpg'
    },
    {
      initials: 'SG',
      name: 'Hon. Sam George',
      title: 'Minister for Communication, Republic of Ghana',
      badge: 'Keynote',
      image: '/sam.jpg'
    },
  ];

  return (
    <div>
      <div className="section-eyebrow" style={{ marginBottom: '1.5rem' }}>
        Keynote Speakers
      </div>
      <div className="speakers-grid">
        {speakers.map((speaker, idx) => (
          <div key={idx} className="speaker-card">
            {speaker.image ? (
              <img src={speaker.image} alt={speaker.name} className="speaker-avatar" style={{ objectFit: 'cover' }} />
            ) : (
              <div className="speaker-avatar">{speaker.initials}</div>
            )}
            <h4>{speaker.name}</h4>
            <p>{speaker.title}</p>
            <span className="speaker-badge">{speaker.badge}</span>
          </div>
        ))}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,255,65,0.03)', border: '1px dashed var(--border)' }}>
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: '0.7rem',
              color: 'var(--text-dim)',
              letterSpacing: '2px',
              textAlign: 'center',
            }}
          >
            10+ additional speakers announced August 2026
          </p>
        </div>
      </div>
    </div>
  );
}
