'use client';

import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';

const partners = [
  {
    name: 'Huawei Ghana',
    category: 'Platinum Sponsor',
    description: 'Leading global ICT infrastructure and smart device provider.',
  },
  {
    name: 'Ministry of Communication & Digitalization',
    category: 'Government Partner',
    description: 'Supporting digital transformation across Ghana.',
  },
  {
    name: 'MTN Ghana',
    category: 'Gold Sponsor',
    description: 'Leading telecommunications and digital services provider.',
  },
  {
    name: 'MEST Ghana',
    category: 'Education Partner',
    description: 'Africa\'s premier tech entrepreneurship program.',
  },
  {
    name: 'Inclab',
    category: 'Tech Partner',
    description: 'Innovation and incubation center for startups.',
  },
  {
    name: 'Trite',
    category: 'Security Partner',
    description: 'Professional cybersecurity training and consulting.',
  },
];

export default function SponsorsPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>Our Partners</h1>
          <p className="page-header-subtitle">Those Who Make Us Grow</p>
          <p className="page-header-description">Hack-Code is supported by leading organizations committed to advancing cybersecurity excellence in Africa</p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container">
          <div className="space-y-16">
            {/* Why Partner Section */}
            <div className="card card-large">
              <h2 className="section-subtitle mb-4">Partner With Hack-Code</h2>
              <p className="leading-relaxed mb-4" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>
                We are actively seeking organizations that share our commitment to developing Africa's
                cybersecurity talent. Partnership packages include branding opportunities, networking
                access, and direct connections with top competition performers.
              </p>
              <a
                href="/contact"
                className="inline-block hover:underline font-bold"
                style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}
              >
                Become a Partner →
              </a>
            </div>

            {/* Partners Grid */}
            <div>
              <h2 className="section-subtitle mb-8">2026 Partners</h2>
              <div className="grid grid-3 gap-6">
                {partners.map((partner, idx) => (
                  <div key={idx} className="card" onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--green)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                    <span className="badge" style={{ backgroundColor: '#003b10', color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>
                      {partner.category}
                    </span>
                    <h3 className="font-black mb-2 text-lg" style={{ fontFamily: "'Orbitron', sans-serif", color: 'var(--text)' }}>
                      {partner.name}
                    </h3>
                    <p className="text-sm" style={{ color: '#6a9970', fontFamily: "'Rajdhani', sans-serif" }}>{partner.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sponsorship Tiers */}
            <div>
              <h2 className="section-subtitle mb-8">Sponsorship Opportunities</h2>
              <div className="grid grid-3 gap-6">
                {[
                  { tier: 'Platinum', features: ['Logo prominently featured', '10 VIP passes', 'Speaking slot opportunity', 'Booth at venue'] },
                  { tier: 'Gold', features: ['Logo featured', '5 VIP passes', 'Logo on materials', 'Booth at venue'] },
                  { tier: 'Silver', features: ['Logo featured', '2 VIP passes', 'Logo on materials'] },
                ].map((tier, idx) => (
                  <div key={idx} className="card">
                    <h3 className="font-black mb-4 text-xl" style={{ color: 'var(--green)', fontFamily: "'Orbitron', sans-serif" }}>{tier.tier}</h3>
                    <ul className="space-y-2">
                      {tier.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-2" style={{ color: 'var(--text)', fontFamily: "'Rajdhani', sans-serif" }}>
                          <span style={{ color: 'var(--green)' }}>✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
