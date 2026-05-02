// Schema.tsx - SEO JSON-LD Structured Data
export function BrCTFSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        '@id': 'https://www.brctfghana.com/#event',
        name: 'brCTF - 4th Annual Capture The Flag Competition',
        description: "Ghana's premier 24-hour cybersecurity competition where cyber talent competes to break the code and capture the flag.",
        image: 'https://www.brctfghana.com/og-image.jpg',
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
        organizer: {
          '@type': 'Organization',
          name: 'brCTF',
          url: 'https://www.brctfghana.com',
        },
        keywords: 'brCTF, CTF Ghana, cybersecurity competition, capture the flag, ethical hacking',
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.brctfghana.com/#organization',
        name: 'brCTF',
        url: 'https://www.brctfghana.com',
        logo: 'https://www.brctfghana.com/logo.png',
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
      {
        '@type': 'WebSite',
        '@id': 'https://www.brctfghana.com/#website',
        url: 'https://www.brctfghana.com',
        name: 'brCTF',
        description: "Ghana's premier 24-hour cybersecurity competition",
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://www.brctfghana.com/search?q={search_term_string}',
          },
          query_input: 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      suppressHydrationWarning
    />
  );
}
