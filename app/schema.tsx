// Schema.tsx - SEO JSON-LD Structured Data
const SITE = 'https://www.brctfghana.com';

function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      suppressHydrationWarning
    />
  );
}

// Sitewide: the event and the organisation behind it.
export function BrCTFSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        '@id': `${SITE}/#event`,
        name: 'brCTF - 4th Annual Capture The Flag Competition',
        description: "Ghana's premier 24-hour cybersecurity competition where cyber talent competes to break the code and capture the flag.",
        image: `${SITE}/og-image.jpg`,
        startDate: '2026-10-23T09:00:00Z',
        endDate: '2026-10-25T09:00:00Z',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: "Kobi's Event Centre",
          address: {
            '@type': 'PostalAddress',
            streetAddress: "Kobi's Event Centre",
            addressLocality: 'Accra',
            addressRegion: 'Greater Accra',
            addressCountry: 'GH',
          },
        },
        organizer: { '@id': `${SITE}/#organization` },
        keywords: 'brCTF, CTF Ghana, cybersecurity competition, capture the flag, ethical hacking',
      },
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'brCTF',
        alternateName: 'brCTF Ghana',
        url: SITE,
        logo: `${SITE}/brctf-logo.png`,
        description: "Ghana's premier 24-hour cybersecurity competition",
        sameAs: [
          'https://twitter.com/brctfgh',
          'https://instagram.com/brctfgh',
        ],
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'GH',
          addressLocality: 'Accra',
        },
      },
    ],
  };

  return <JsonLd schema={schema} />;
}

// Homepage only: Google reads the site name from WebSite markup on the home page.
export function WebSiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: `${SITE}/`,
    name: 'brCTF',
    alternateName: 'brCTF Ghana',
    description: "Ghana's premier 24-hour cybersecurity competition",
    publisher: { '@id': `${SITE}/#organization` },
    inLanguage: 'en-GH',
  };

  return <JsonLd schema={schema} />;
}
