export function Timeline() {
  const timelineEvents = [
    { date: 'July 1, 2026', event: 'Early Bird Registration Opens' },
    {
      date: 'July 30, 2026',
      event: 'Early Bird Pricing Closes',
      note: 'Lock in the best rate before it ends.',
    },
    { date: 'August 1, 2026', event: 'Full Programme Published' },
    {
      date: 'August 15, 2026',
      event: 'Call for Papers Deadline',
      note: 'Submit your research for consideration.',
    },
    { date: 'August 31, 2026', event: 'Standard Registration Closes' },
    {
      date: 'October 8–10, 2026',
      event: '🔴 Cyber Summit 2026',
      note: 'Great Hall Auditorium, KNUST, Kumasi, Ghana',
      isMain: true,
    },
  ];

  return (
    <section id="dates" className="section-pad">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
        <div>
          <div className="section-eyebrow">Key Dates</div>
          <h2 className="section-title">Mark Your Calendar</h2>
          <p className="section-lead">
            Don't miss your window. Early bird registration offers the best rates and priority
            access to workshop seats.
          </p>
        </div>
        <div className="timeline">
          {timelineEvents.map((item, idx) => (
            <div
              key={idx}
              className="tl-item"
              style={item.isMain ? { paddingBottom: 0 } : undefined}
            >
              <div
                className="tl-date"
                style={item.isMain ? { color: 'var(--amber)' } : undefined}
              >
                {item.date}
              </div>
              <div
                className="tl-event"
                style={item.isMain ? { color: '#fff', fontSize: '1.1rem' } : undefined}
              >
                {item.event}
              </div>
              {item.note && <div className="tl-note">{item.note}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
