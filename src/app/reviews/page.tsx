import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { ReviewSchema } from "@/components/seo/review-schema";
import { FAQSchema } from "@/components/seo/faq-schema";
import { CTABanner } from "@/components/layout/cta-banner";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Reviews & FAQ",
  description: `Read reviews from ${siteConfig.business.name} customers in Austin, TX. See why homeowners trust us for spray foam insulation. Plus answers to common questions.`,
};

export default function ReviewsPage() {
  const { business, reviews } = siteConfig;

  // Calculate aggregate rating
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <>
      <ReviewSchema />
      <FAQSchema />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Reviews & FAQ
            </h1>
            <p className="text-xl text-muted-foreground">
              See what our customers are saying about {business.name}, and find
              answers to common questions about spray foam insulation.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 bg-background border px-4 py-2 rounded-full">
              <span className="text-2xl font-bold text-primary">
                {avgRating.toFixed(1)}
              </span>
              <span className="text-muted-foreground">
                out of 5 based on {reviews.length} reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQAccordion />

      {/* Additional Info */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-6">
              Can&apos;t find the answer you&apos;re looking for? Our team is here to
              help. Contact us for personalized assistance with your insulation
              project.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`tel:${business.phone}`}
                className="text-lg font-semibold text-primary hover:underline"
              >
                Call {business.phone}
              </a>
              <span className="hidden sm:inline text-muted-foreground">or</span>
              <a
                href={`mailto:${business.email}`}
                className="text-lg font-semibold text-primary hover:underline"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Get Started?"
        subtitle="Join our satisfied customers and start saving on energy bills."
      />
    </>
  );
}
