'use client';

import { useState } from 'react';

interface EventImage {
  src: string;
  alt: string;
  caption?: string;
}

export function PreviousEvents() {
  const [selectedImage, setSelectedImage] = useState<EventImage | null>(null);

  // Add your event images here
  const eventImages: EventImage[] = [
    { src: '/events/event-1.jpg', alt: 'Hack-Code 2025 Opening Ceremony', caption: 'Opening Ceremony 2025' },
    { src: '/events/event-2.jpg', alt: 'Participants competing in CTF', caption: 'Live Competition' },
    { src: '/events/event-3.jpg', alt: 'Award ceremony winners', caption: 'Award Ceremony' },
    { src: '/events/event-4.jpg', alt: 'Keynote speaker presentation', caption: 'Keynote Session' },
    { src: '/events/event-5.jpg', alt: 'Networking event', caption: 'Networking Reception' },
    { src: '/events/event-6.jpg', alt: 'Workshop attendees', caption: 'Technical Workshop' },
  ];

  return (
    <section id="gallery" className="section-pad" style={{ background: 'var(--bg-panel)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div className="section-eyebrow">Past Events</div>
        <h2 className="section-title">Moments from Previous Hack-Code Events</h2>
        <p className="section-lead">
          Relive the energy, competition, and camaraderie from previous Hack-Code competitions. 
          See what you can expect at this year's event.
        </p>

        <div className="gallery-grid">
          {eventImages.map((image, idx) => (
            <div 
              key={idx} 
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
              style={{ cursor: 'pointer' }}
            >
              <div className="gallery-image-wrapper">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23070f08" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Share Tech Mono" font-size="14" fill="%2300ff41"%3EImage not found%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div className="gallery-overlay">
                  <span style={{ color: 'var(--green)', fontFamily: "'Share Tech Mono', monospace", fontSize: '0.8rem' }}>
                    + View
                  </span>
                </div>
              </div>
              {image.caption && (
                <p className="gallery-caption">{image.caption}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div 
          className="gallery-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div className="gallery-modal-content">
            <button 
              className="gallery-close"
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'transparent',
                border: '1px solid var(--green)',
                color: 'var(--green)',
                padding: '8px 16px',
                cursor: 'pointer',
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '0.8rem',
              }}
            >
              CLOSE
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt}
              style={{ maxWidth: '90%', maxHeight: '80vh', borderRadius: '4px' }}
            />
            {selectedImage.caption && (
              <p style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--text-dim)' }}>
                {selectedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
