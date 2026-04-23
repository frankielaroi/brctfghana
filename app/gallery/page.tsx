'use client';

import { Navigation } from '@/components/Navigation';
import { MatrixCanvas } from '@/components/MatrixCanvas';

const galleryImages = [
  {
    id: 1,
    title: 'Opening Ceremony 2024',
    image: '🎯',
    year: '2024',
  },
  {
    id: 2,
    title: 'Hacking in Progress',
    image: '💻',
    year: '2024',
  },
  {
    id: 3,
    title: 'Team Competition',
    image: '👥',
    year: '2024',
  },
  {
    id: 4,
    title: 'Prize Ceremony',
    image: '🏆',
    year: '2024',
  },
  {
    id: 5,
    title: 'Workshop Session',
    image: '📚',
    year: '2024',
  },
  {
    id: 6,
    title: 'Networking Event',
    image: '🤝',
    year: '2024',
  },
  {
    id: 7,
    title: 'Security Challenge',
    image: '🔐',
    year: '2024',
  },
  {
    id: 8,
    title: 'Award Winners',
    image: '⭐',
    year: '2024',
  },
  {
    id: 9,
    title: 'Closing Session',
    image: '🎊',
    year: '2024',
  },
];

export default function GalleryPage() {
  return (
    <>
      <MatrixCanvas />
      <Navigation />

      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-badge">
            <span>&gt; HACK-CODE 2026</span>
          </div>
          <h1>Gallery</h1>
          <p className="page-header-subtitle">Moments from Our Journey</p>
          <p className="page-header-description">
            Relive the excitement and achievements from Hack-Code events
          </p>
        </div>
      </div>

      <div className="page-layout">
        <div className="page-layout-container">
          {/* Image Grid */}
          <div className="grid grid-3 gap-6">
            {galleryImages.map((img) => (
              <div
                key={img.id}
                className="card"
                style={{
                  cursor: 'pointer',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <div
                  style={{
                    fontSize: '4rem',
                    width: '100%',
                    height: '200px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#003b10',
                    marginBottom: '1rem',
                    borderRadius: '0.25rem',
                  }}
                >
                  {img.image}
                </div>
                <h3
                  className="font-black text-sm"
                  style={{ fontFamily: "'Orbitron', sans-serif", color: 'var(--text)' }}
                >
                  {img.title}
                </h3>
                <p className="text-xs" style={{ color: 'var(--green)', fontFamily: "'Rajdhani', sans-serif" }}>
                  {img.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
