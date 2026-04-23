'use client';

import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';

export default function ContactPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>Get in Touch</h1>
          <p className="page-header-subtitle">Contact BRCTF</p>
          <p className="page-header-description">
            Have questions? We'd love to hear from you. Reach out to our team.
          </p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container">
          <div className="grid grid-2-fixed gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="section-subtitle mb-6">Send us a message</h2>
              <form className="space-y-4">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-input" placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-input" placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select className="form-select">
                    <option value="">Select a subject</option>
                    <option value="registration">Registration Question</option>
                    <option value="sponsorship">Sponsorship Inquiry</option>
                    <option value="workshop">Workshop Question</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Your message..."></textarea>
                </div>
                <button type="submit" className="button button-large">Send Message</button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="section-subtitle mb-6">Other ways to reach us</h2>
              <div className="space-y-6">
                <div className="info-box">
                  <div className="info-box-title">Email</div>
                  <div className="info-box-content">hello@hackcode2026.com</div>
                </div>
                <div className="info-box">
                  <div className="info-box-title">Location</div>
                  <div className="info-box-content">
                    Kwame Nkrumah University of Science and Technology (KNUST)<br />
                    Kumasi, Ghana
                  </div>
                </div>
                <div className="info-box">
                  <div className="info-box-title">Event Date</div>
                  <div className="info-box-content">
                    October 8–10, 2026<br />
                    Great Hall Auditorium
                  </div>
                </div>
                <div className="info-box">
                  <div className="info-box-title">Follow Us</div>
                  <div className="flex gap-4" style={{ marginTop: '0.5rem' }}>
                    <a href="#" className="text-primary" style={{ textDecoration: 'none', cursor: 'pointer' }}>Twitter</a>
                    <a href="#" className="text-primary" style={{ textDecoration: 'none', cursor: 'pointer' }}>LinkedIn</a>
                    <a href="#" className="text-primary" style={{ textDecoration: 'none', cursor: 'pointer' }}>Discord</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
