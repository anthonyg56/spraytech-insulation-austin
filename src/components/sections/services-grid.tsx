import Link from 'next/link';
import {
  Layers,
  Shield,
  Home,
  LayoutGrid,
  ArrowDownCircle,
  Square,
  Trash2,
  ClipboardCheck,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

// Map icon names to components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Shield,
  Home,
  LayoutGrid,
  ArrowDownCircle,
  Square,
  Trash2,
  ClipboardCheck,
};

interface ServicesGridProps {
  limit?: number;
  showViewAll?: boolean;
}

export function ServicesGrid({ limit, showViewAll = true }: ServicesGridProps) {
  const { services } = siteConfig;
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Insulation Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From attics to crawl spaces, we provide comprehensive spray foam insulation
            solutions for every part of your home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayServices.map((service) => {
            const Icon = iconMap[service.icon] || Layers;
            return (
              <Card key={service.slug} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <CardDescription>{service.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  {service.priceRange && (
                    <p className="text-sm text-muted-foreground mb-3">
                      <span className="font-medium">Starting at:</span> {service.priceRange}
                    </p>
                  )}
                  <Link
                    href={`/services/${service.slug}`}
                    className={cn(buttonVariants({ variant: "outline" }), "w-full")}
                  >
                    Learn More
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {showViewAll && limit && limit < services.length && (
          <div className="text-center mt-8">
            <Link
              href="/services"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
