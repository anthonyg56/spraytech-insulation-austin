import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { AboutPreview } from "@/components/sections/about-preview";
import { Testimonials } from "@/components/sections/testimonials";
import { ServiceAreas } from "@/components/sections/service-areas";
import { CTABanner } from "@/components/layout/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid limit={4} />
      <AboutPreview />
      <Testimonials limit={4} />
      <ServiceAreas />
      <CTABanner />
    </>
  );
}
