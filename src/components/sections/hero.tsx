import Link from 'next/link';
import { Phone, CheckCircle } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

const trustBadges = [
  "Licensed Insulation Contractor",
  "BPI Certified",
  "Energy Star Partner",
  "Free Energy Assessments",
  "Lifetime Warranty",
];

export function Hero() {
  const { business } = siteConfig;

  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
      <div className="container">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <CheckCircle className="h-4 w-4" />
            Austin&apos;s Trusted Insulation Experts
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            {business.tagline}
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Professional spray foam insulation for Austin homes and businesses.
            Save up to 50% on energy bills with our lifetime insulation solutions.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "text-lg")}
            >
              Get Free Energy Assessment
            </Link>
            <a
              href={`tel:${business.phone}`}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "text-lg")}
            >
              <Phone className="mr-2 h-5 w-5" />
              {business.phone}
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-3">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 bg-background border px-3 py-1.5 rounded-full text-sm"
              >
                <CheckCircle className="h-3.5 w-3.5 text-primary" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
