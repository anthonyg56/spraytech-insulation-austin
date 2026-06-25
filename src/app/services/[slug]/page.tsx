import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LeadCaptureForm } from "@/components/forms/lead-capture-form";
import { ServiceSchema } from "@/components/seo/service-schema";
import { CTABanner } from "@/components/layout/cta-banner";
import { siteConfig } from "@/lib/config";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.name,
    description: `${service.shortDescription} Professional ${service.name.toLowerCase()} services in ${siteConfig.business.address.city}, ${siteConfig.business.address.state}. Free estimates!`,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const { business } = siteConfig;

  // Get related services (excluding current)
  const relatedServices = siteConfig.services
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <ServiceSchema service={service} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="container">
          <Link
            href="/services"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Services
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.name}</h1>
            <p className="text-xl text-muted-foreground">{service.shortDescription}</p>
            {service.priceRange && (
              <p className="text-lg font-medium text-primary mt-4">
                Starting at: {service.priceRange}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-4">About This Service</h2>
              <p className="text-muted-foreground mb-8">{service.fullDescription}</p>

              {/* Features */}
              <h3 className="text-xl font-semibold mb-4">What&apos;s Included</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Why Choose Us */}
              <h3 className="text-xl font-semibold mb-4">
                Why Choose {business.name}?
              </h3>
              <ul className="space-y-2 text-muted-foreground mb-8">
                <li>• Licensed and insured professionals</li>
                <li>• Free energy assessments and estimates</li>
                <li>• Premium materials with lifetime warranty</li>
                <li>• Clean, professional workmanship</li>
                <li>• Serving {business.address.city} since {business.yearEstablished}</li>
              </ul>

              {/* Related Services */}
              <h3 className="text-xl font-semibold mb-4">Related Services</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {relatedServices.map((related) => (
                  <Card key={related.slug}>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">{related.name}</h4>
                      <Link
                        href={`/services/${related.slug}`}
                        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}
                      >
                        Learn More
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar - Lead Form */}
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <LeadCaptureForm
                    defaultService={service.slug}
                    showServiceSelect={false}
                    title={`Request ${service.name}`}
                    subtitle="Get a free quote for your project."
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready for ${service.name}?`}
        subtitle="Contact us today for a free estimate."
      />
    </>
  );
}
