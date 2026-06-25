import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteConfig } from '@/lib/config';

interface FAQAccordionProps {
  limit?: number;
  category?: string;
}

export function FAQAccordion({ limit, category }: FAQAccordionProps) {
  let faqs = siteConfig.faqs;

  // Filter by category if provided
  if (category) {
    faqs = faqs.filter((faq) => faq.category === category);
  }

  // Limit number of FAQs
  if (limit) {
    faqs = faqs.slice(0, limit);
  }

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about spray foam insulation? Find answers to the most
            common questions below.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
