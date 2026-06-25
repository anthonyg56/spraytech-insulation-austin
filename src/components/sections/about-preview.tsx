import Link from 'next/link';
import { CheckCircle, Award, Users, Calendar } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

const highlights = [
  {
    icon: Calendar,
    label: "Years of Experience",
    value: `${new Date().getFullYear() - siteConfig.business.yearEstablished}+`,
  },
  {
    icon: Users,
    label: "Happy Customers",
    value: "500+",
  },
  {
    icon: Award,
    label: "Energy Savings",
    value: "Up to 50%",
  },
];

const benefits = [
  "Licensed and Insured",
  "BPI Certified Professionals",
  "Energy Star Partner",
  "Free Energy Assessments",
  "Lifetime Warranty on Materials",
  "Local Austin Company",
];

export function AboutPreview() {
  const { business } = siteConfig;

  return (
    <section className="py-16">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose {business.name}?
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Since {business.yearEstablished}, we&apos;ve been helping Austin homeowners save money
              and improve comfort with professional spray foam insulation. Our team is
              committed to quality workmanship and customer satisfaction.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Learn More About Us
            </Link>
          </div>

          {/* Stats */}
          <div className="bg-muted/50 rounded-2xl p-8">
            <div className="grid grid-cols-3 gap-6">
              {highlights.map((item) => (
                <div key={item.label} className="text-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-primary">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="mt-8 pt-8 border-t">
              <blockquote className="text-center">
                <p className="text-lg italic text-muted-foreground mb-2">
                  &quot;The last insulation your home will ever need.&quot;
                </p>
                <p className="text-sm font-medium">— {business.name} Promise</p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
