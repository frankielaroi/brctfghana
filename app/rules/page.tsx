'use client';

import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';

export default function RulesPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>Rules & Eligibility</h1>
          <p className="page-header-subtitle">Competition Guidelines</p>
          <p className="page-header-description">Everything you need to know to compete fairly and ethically</p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container">
          <div className="flex gap-12" style={{flexWrap: 'wrap'}}>
            <div className="flex-1" style={{minWidth: '250px'}}>
              {/* Main Content */}
              {/* Who Can Apply */}
              <div className="mb-12">
                <h2 className="section-subtitle mb-6">Who Can Apply</h2>
                <ul className="space-y-3">
                  {[
                    'Individual participants welcome — solo entries fully supported',
                    'Teams of up to 4 members',
                    'Start-ups not less than one year old',
                    'Participants must be 16 years or older',
                    'Those under 18 require parental or guardian consent',
                    'Any experience level — beginner tracks available',
                    'International participants welcome',
                    'No formal qualifications required',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <span className="font-black flex-shrink-0 mt-1" style={{ color: 'var(--green)' }}>✓</span>
                      <span style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Competition Rules */}
              <div className="mb-12">
                <h2 className="section-subtitle mb-6">Competition Rules</h2>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Sandbox Environment',
                      text: 'All hacking must occur strictly within the provided CTF environment. No real systems are ever targeted.',
                    },
                    {
                      title: 'Zero External Attacks',
                      text: 'Attacking external systems, infrastructure, or systems outside the competition environment results in immediate disqualification.',
                    },
                    {
                      title: 'No Flag Sharing',
                      text: 'Sharing flags or solutions with other teams is prohibited and grounds for disqualification.',
                    },
                    {
                      title: 'Tool Restrictions',
                      text: 'Automated mass brute-force tools against platform infrastructure are not permitted.',
                    },
                    {
                      title: 'Ethical Conduct',
                      text: 'All participants must adhere to ethical hacking principles and respect the integrity of the competition.',
                    },
                    {
                      title: 'Judges Final',
                      text: 'Judges\' decisions on scoring and disputes are final and binding.',
                    },
                  ].map((rule, idx) => (
                    <div key={idx} className="border-left-green p-4 rounded">
                      <h3 className="font-bold mb-2" style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>{rule.title}</h3>
                      <p className="text-sm" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>{rule.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code of Conduct */}
              <div>
                <h2 className="section-subtitle mb-6">Code of Conduct</h2>
                <p className="leading-relaxed mb-4" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>
                  Hack-Code is committed to providing a safe, inclusive, and respectful environment for
                  all participants. We have zero tolerance for harassment, discrimination, or disruptive
                  behavior.
                </p>
                <p className="leading-relaxed" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>
                  All participants, organizers, and sponsors are expected to uphold these values and
                  treat each other with respect. Violations may result in disqualification from the
                  competition.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar-sticky" style={{width: '280px'}}>
              <div className="card space-y-4">
                <h3 className="text-lg font-black" style={{ fontFamily: "'Orbitron', sans-serif" }}>Quick Info</h3>

                <div className="border-top">
                  <p className="text-sm font-bold" style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>Event Date</p>
                  <p style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>October 8–10, 2026</p>
                </div>

                <div className="border-top">
                  <p className="text-sm font-bold" style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>Location</p>
                  <p style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>KNUST, Kumasi, Ghana</p>
                </div>

                <div className="border-top">
                  <p className="text-sm font-bold" style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>Registration</p>
                  <p className="text-sm mb-3" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>Opens July 1, 2026</p>
                  <a
                    href="#register"
                    className="button button-large"
                    style={{fontSize: '0.875rem'}}
                  >
                    Register
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
