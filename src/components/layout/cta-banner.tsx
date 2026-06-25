import Link from 'next/link';
import { Phone } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  showPhone?: boolean;
}

export function CTABanner({
  title = "Ready to Cut Your Energy Bills?",
  subtitle = "Get a free energy assessment and quote today.",
  showPhone = true,
}: CTABannerProps) {
  const { business } = siteConfig;

  return (
    <section className="bg-primary text-primary-foreground py-12">
      <div className="container text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{title}</h2>
        <p className="text-lg opacity-90 mb-6">{subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className={cn(buttonVariants({ size: "lg", variant: "secondary" }))}
          >
            Get Free Quote
          </Link>
          {showPhone && (
            <a
              href={`tel:${business.phone}`}
              className="flex items-center gap-2 text-lg font-semibold hover:opacity-80"
            >
              <Phone className="h-5 w-5" />
              {business.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
