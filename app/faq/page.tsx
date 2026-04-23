'use client';

import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';

const faqs = [
  {
    question: 'Who can participate in Hack-Code?',
    answer:
      'Anyone 16 years or older can participate! You can compete as an individual or in teams of up to 4 members. No degree or formal certification is required – just curiosity, ethical conduct, and cybersecurity interest.',
  },
  {
    question: 'Do I need cybersecurity experience?',
    answer:
      'No! We have challenges for all skill levels. Our beginner tracks are specifically designed for those new to cybersecurity. Whether you are a seasoned pen tester or a curious learner, there is a challenge for you.',
  },
  {
    question: 'What is the competition format?',
    answer:
      'Hack-Code is a Capture the Flag (CTF) style competition. All activities take place in a fully sandboxed, legal environment. You will never attack real systems. Challenges cover web exploitation, cryptography, reverse engineering, and network forensics.',
  },
  {
    question: 'Where and when is the competition?',
    answer:
      'Hack-Code 2026 takes place October 8–10, 2026, at the Great Hall Auditorium in Kumasi, Ghana. It is part of the larger Cyber Summit 2026 conference.',
  },
  {
    question: 'How much does it cost to register?',
    answer:
      'Early bird pricing (until July 30) offers the best rates. Standard pricing applies from August 1 onwards. All finalists receive certificates and digital badges. Top performers win cash prizes and internship opportunities.',
  },
  {
    question: 'Can I participate remotely?',
    answer:
      'The live event is in-person in Kumasi, Ghana. However, the competition challenges are designed to be fair regardless of location. We strongly encourage in-person attendance for the full experience, networking, and additional workshop opportunities.',
  },
  {
    question: 'What are the competition rules?',
    answer:
      'All hacking must occur within the provided CTF environment. Attacking external systems results in immediate disqualification. Sharing flags or solutions with other teams is prohibited. Automated mass brute-force tools against platform infrastructure are not allowed.',
  },
  {
    question: 'What do winners receive?',
    answer:
      '1st place: Cash prize + sponsor internship at Huawei Ghana + two-day tour at Huawei HQ in China. 2nd place: Cash prize + MEST Ghana internship. 3rd place: Cash prize + full Cyber Summit conference pass. All finalists receive certificates and digital badges.',
  },
];

export default function FAQPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>Frequently Asked Questions</h1>
          <p className="page-header-subtitle">Your questions answered</p>
          <p className="page-header-description">
            Everything you need to know about Hack-Code 2026
          </p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container" style={{ maxWidth: '48rem' }}>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <details key={idx} className="card">
                <summary className="flex justify-between items-center p-6 cursor-pointer">
                  <h3 className="section-subtitle" style={{ marginBottom: 0 }}>{faq.question}</h3>
                  <span className="text-primary" style={{ fontSize: '1.5rem', marginLeft: '1rem' }}>+</span>
                </summary>
                <div className="details-content">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          {/* Additional contact */}
          <div className="info-box mt-12">
            <p className="mb-4">
              Don't see your question answered here?
            </p>
            <a href="/contact" className="text-primary" style={{ textDecoration: 'none', fontWeight: 'bold' }}>
              Contact us →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
