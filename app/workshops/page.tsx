'use client';

import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';


const workshops = [
  {
    title: 'Web Application Security Deep Dive',
    instructor: 'Kofi Mensah, Security Researcher',
    duration: 'Full Day (6 hours)',
    level: 'Intermediate',
    description: 'From OWASP Top 10 to zero-day hunting. Learn exploitation techniques, defensive strategies, and how modern web apps fail security audits.',
    seats: 30,
  },
  {
    title: 'Reverse Engineering Malware',
    instructor: 'Amara Okonkwo, Malware Analyst',
    duration: 'Half Day (3 hours)',
    level: 'Advanced',
    description: 'Static and dynamic analysis of real-world malware. Sandbox techniques, behavior analysis, and attribution.',
    seats: 25,
  },
  {
    title: 'Cryptography for Hackers',
    instructor: 'Dr. James Adeyemi, Cryptographer',
    duration: 'Full Day (6 hours)',
    level: 'Intermediate',
    description: 'From RSA to post-quantum cryptography. Break weak implementations and understand why crypto matters.',
    seats: 35,
  },
  {
    title: 'Red Teaming Operations',
    instructor: 'Kwesi Boateng, Pentester',
    duration: 'Full Day (6 hours)',
    level: 'Advanced',
    description: 'Plan and execute realistic attack scenarios. Social engineering, physical security, and advanced exploitation techniques.',
    seats: 20,
  },
  {
    title: 'Beginner CTF Bootcamp',
    instructor: 'Team BRCTF',
    duration: 'Half Day (3 hours)',
    level: 'Beginner',
    description: 'New to CTF? Learn the basics. We will solve easy challenges together and teach you the mindset of a hacker.',
    seats: 50,
  },
  {
    title: 'Network Forensics & Traffic Analysis',
    instructor: 'Zainab Hassan, Network Security Expert',
    duration: 'Half Day (3 hours)',
    level: 'Intermediate',
    description: 'Analyze network traffic to detect attacks. Wireshark, tcpdump, and hunt for suspicious patterns.',
    seats: 28,
  },
];

export default function WorkshopsPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>Workshops</h1>
          <p className="page-header-subtitle">Learn From Industry Experts</p>
          <p className="page-header-description">Deep-dive technical workshops covering advanced and beginner cybersecurity topics</p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container">
          <div className="space-y-12">
            {/* Info Banner */}
            <div className="info-box" style={{ borderColor: 'var(--green)', backgroundColor: '#003b10' }}>
              <p style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>
                <span className="font-bold" style={{ color: 'var(--green)' }}>Early Bird Pricing:</span> Register before July 30, 2026
                for special workshop bundle rates. Seats are limited — register early to secure your spot.
              </p>
            </div>

            {/* Workshops Grid */}
            <div className="grid grid-2 gap-6">
              {workshops.map((workshop, idx) => {
                const levelStyles = {
                  'Beginner': { backgroundColor: '#003b10', color: 'var(--green)' },
                  'Intermediate': { backgroundColor: '#1a3d1e', color: 'var(--green)' },
                  'Advanced': { borderWidth: '1px', borderColor: 'var(--green)', color: 'var(--green)' }
                };
                return (
                  <div key={idx} className="card" onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--green)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-black flex-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>{workshop.title}</h3>
                      <span
                        className="px-3 py-1 text-xs font-bold rounded whitespace-nowrap ml-2"
                        style={levelStyles[workshop.level as keyof typeof levelStyles]}
                      >
                        {workshop.level}
                      </span>
                    </div>

                    <p className="text-sm font-bold mb-3" style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>{workshop.instructor}</p>

                    <p className="mb-4" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>{workshop.description}</p>

                    <div className="pt-4 space-y-2 text-sm border-top">
                      <div className="flex justify-between" style={{ color: '#6a9970', fontFamily: "'Rajdhani', sans-serif" }}>
                        <span>Duration:</span>
                        <span>{workshop.duration}</span>
                      </div>
                      <div className="flex justify-between" style={{ color: '#6a9970', fontFamily: "'Rajdhani', sans-serif" }}>
                        <span>Seats Available:</span>
                        <span className="font-bold" style={{ color: 'var(--green)' }}>{workshop.seats}</span>
                      </div>
                    </div>

                    <button className="button button-large mt-4" style={{fontSize: '0.875rem'}}>
                      Reserve Seat
                    </button>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="card card-large text-center">
              <h3 className="text-2xl font-black mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Ready to learn from the best?
              </h3>
              <p className="mb-6" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>
                Register for the full Cyber Summit 2026 to access all workshops and conference sessions.
              </p>
              <a
                href="#register"
                className="button"
                style={{display: 'inline-block', padding: '0.75rem 2rem'}}
              >
                Get Summit Pass
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
