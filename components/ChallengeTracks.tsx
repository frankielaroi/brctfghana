export function ChallengeTracks() {
  const tracks = [
    {
      icon: '[WEB]',
      title: 'Web Exploitation',
      desc: 'SQL injection, XSS, CSRF, authentication bypasses, and API vulnerabilities. If it runs in a browser, you\'ll find the cracks.',
    },
    {
      icon: '[CRYPTO]',
      title: 'Cryptography',
      desc: 'Break ciphers, crack hashes, and exploit weak crypto implementations. Mathematics as your weapon.',
    },
    {
      icon: '[REV]',
      title: 'Reverse Engineering',
      desc: 'Analyse binaries, decompile code, and uncover hidden logic in executables. Peel back the layers to find what\'s hiding inside.',
    },
    {
      icon: '[NET]',
      title: 'Network Forensics',
      desc: 'Packet analysis, protocol exploitation, and traffic interception challenges. The network never lies — if you know where to look.',
    },
  ];

  return (
    <section id="tracks" className="section-pad">
      <div className="container">
        <div className="section-eyebrow">Challenge Tracks</div>
        <h2 className="section-title">Choose Your Battlefield</h2>
        <p className="section-lead">
          Our challenges are crafted by industry professionals from leading cybersecurity firms.
          Whether you're a seasoned pen tester or a curious beginner, there's a track for you.
        </p>
        <div className="tracks-grid">
          {tracks.map((track, idx) => (
            <div key={idx} className="track-card">
              <span className="track-icon">{track.icon}</span>
              <h3>{track.title}</h3>
              <p>{track.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
