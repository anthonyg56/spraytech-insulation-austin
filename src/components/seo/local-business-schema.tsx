import { siteConfig } from '@/lib/config';

interface LocalBusinessSchemaProps {
  pageUrl?: string;
}

export function LocalBusinessSchema({ pageUrl }: LocalBusinessSchemaProps) {
  const { business, reviews, social } = siteConfig;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://spraytechinsulation.com';

  // Calculate aggregate rating from reviews
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#organization`,
    name: business.name,
    description: business.description,
    url: pageUrl || baseUrl,
    telephone: business.phone,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: business.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '16:00',
      },
    ],
    areaServed: business.serviceAreas.map((area) => ({
      '@type': 'City',
      name: area,
    })),
    priceRange: '$$',
    image: `${baseUrl}/images/og-image.jpg`,
    logo: `${baseUrl}/images/logo.png`,
    sameAs: Object.values(social).filter(Boolean),
    ...(avgRating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: avgRating.toFixed(1),
        reviewCount: reviews.length,
        bestRating: 5,
        worstRating: 1,
      },
    }),
    foundingDate: String(business.yearEstablished),
    paymentAccepted: 'Cash, Credit Card, Check, Financing',
    ...(business.license && {
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        recognizedBy: {
          '@type': 'Organization',
          name: `${business.address.state} Licensing Board`,
        },
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
