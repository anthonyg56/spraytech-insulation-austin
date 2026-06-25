import type { Metadata } from "next";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CTABanner } from "@/components/layout/cta-banner";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Professional spray foam insulation services in Austin, TX. Open-cell, closed-cell, attic insulation, crawl space encapsulation, and more. Free estimates!`,
};

export default function ServicesPage() {
  const { business } = siteConfig;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our Insulation Services
            </h1>
            <p className="text-xl text-muted-foreground">
              From attics to crawl spaces, we provide comprehensive spray foam
              insulation solutions for homes and businesses throughout{" "}
              {business.address.city} and the surrounding area.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid showViewAll={false} />

      {/* Why Spray Foam Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Choose Spray Foam?</h2>
            <div className="space-y-4 text-muted-foreground text-left">
              <p>
                Spray foam insulation is the most effective insulation solution
                available today. Unlike traditional fiberglass or cellulose, spray
                foam expands to fill every gap and crack, creating a complete air
                seal that stops energy loss.
              </p>
              <p>
                The result? Homeowners typically see 30-50% reduction in energy
                bills, improved comfort year-round, and insulation that lasts the
                lifetime of their home.
              </p>
              <p>
                Whether you need to insulate a new construction, retrofit an
                existing home, or solve specific problems like a hot attic or cold
                crawl space, our team has the expertise to recommend and install
                the right solution for your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Not Sure Which Service You Need?"
        subtitle="Schedule a free energy assessment and we'll recommend the best solution for your home."
      />
    </>
  );
}
