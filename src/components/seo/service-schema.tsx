import { siteConfig } from '@/lib/config';
import type { ServiceConfig } from '@/lib/types/config';

interface ServiceSchemaProps {
  service: ServiceConfig;
}

export function ServiceSchema({ service }: ServiceSchemaProps) {
  const { business } = siteConfig;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://spraytechinsulation.com';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${baseUrl}/services/${service.slug}`,
    name: service.name,
    description: service.fullDescription,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${baseUrl}/#organization`,
      name: business.name,
    },
    areaServed: business.serviceAreas.map((area) => ({
      '@type': 'City',
      name: area,
    })),
    ...(service.priceRange && {
      offers: {
        '@type': 'Offer',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: service.priceRange,
          priceCurrency: 'USD',
        },
      },
    }),
    serviceType: service.name,
    termsOfService: `${baseUrl}/terms`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
