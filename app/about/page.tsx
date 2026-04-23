'use client';

import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';

export default function AboutPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>About Hack-Code</h1>
          <p className="page-header-subtitle">Battle Ready Cyber Training</p>
          <p className="page-header-description">
            Understanding the mission, vision, and impact of Africa's premier cybersecurity competition
          </p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container">
          <div className="space-y-16">
            {/* Mission Section */}
            <div className="grid grid-2-fixed gap-12">
              <div>
                <h2 className="section-subtitle">Our Mission</h2>
                <p className="mb-4">
                  To discover, develop, and deploy Africa's most talented cybersecurity professionals
                  through hands-on competition, mentorship, and career acceleration programs.
                </p>
                <p className="text-muted">
                  We believe that ethical hacking skills, when properly developed and guided, are a
                  powerful force for good. Hack-Code provides the platform, challenges, and
                  opportunities to prove it.
                </p>
              </div>
              <div className="card card-large">
                <div className="space-y-4">
                  <div className="flex gap-3 items-center">
                    <span className="text-primary" style={{ fontSize: '1.5rem' }}>✓</span>
                    <span>500+ Global Participants</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-primary" style={{ fontSize: '1.5rem' }}>✓</span>
                    <span>30+ Countries Represented</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-primary" style={{ fontSize: '1.5rem' }}>✓</span>
                    <span>$50K Prize Pool</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-primary" style={{ fontSize: '1.5rem' }}>✓</span>
                    <span>4 Challenge Tracks</span>
                  </div>
                </div>
              </div>
            </div>

            {/* History Section */}
            <div className="border-top">
              <h2 className="section-subtitle">Our Story</h2>
              <p className="mb-6">
                Hack-Code was born from a simple observation: Africa has incredible cybersecurity
                talent, but it often goes unnoticed. Major tech conferences and competitions are
                concentrated in the US and Europe. Top African talent deserves a world-class platform
                to showcase their skills.
              </p>
              <p className="mb-6">
                In 2022, BRCTF (Battle Ready Cyber Training) launched the first Hack-Code competition
                in Kumasi, Ghana. What started as a regional event has grown into an international
                gathering of security professionals, hackers, and researchers.
              </p>
              <p className="text-muted">
                Today, Hack-Code stands as proof that world-class cybersecurity talent thrives
                everywhere. Our competitors have gone on to secure roles at leading tech companies,
                launched their own security firms, and significantly strengthened Africa's digital
                defenses.
              </p>
            </div>

            {/* CTA */}
            <div className="cta-section" style={{ borderColor: 'var(--green)', backgroundColor: '#003b10' }}>
              <h3 className="cta-section-title">Ready to Join Us?</h3>
              <p className="cta-section-text">
                Register now for Hack-Code 2026 and prove your cybersecurity skills on a global stage.
              </p>
              <Link href="#register" className="button">
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
