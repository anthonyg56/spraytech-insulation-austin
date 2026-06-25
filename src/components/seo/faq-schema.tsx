import { siteConfig } from '@/lib/config';

interface FAQSchemaProps {
  limit?: number;
  category?: string;
}

export function FAQSchema({ limit, category }: FAQSchemaProps) {
  let faqs = siteConfig.faqs;

  // Filter by category if provided
  if (category) {
    faqs = faqs.filter((faq) => faq.category === category);
  }

  // Limit number of FAQs
  if (limit) {
    faqs = faqs.slice(0, limit);
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
