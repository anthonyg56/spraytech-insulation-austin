import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { LeadCaptureForm } from "@/components/forms/lead-capture-form";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.business.name} for a free spray foam insulation estimate in Austin, TX. Call ${siteConfig.business.phone} or fill out our form.`,
};

export default function ContactPage() {
  const { business } = siteConfig;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-muted-foreground">
              Ready to start saving on your energy bills? Get in touch for a free
              energy assessment and quote.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-6 md:p-8">
                  <LeadCaptureForm
                    showServiceSelect={true}
                    showUrgency={true}
                    title="Get Your Free Quote"
                    subtitle="Fill out the form and we'll get back to you within 24 hours."
                  />
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <a
                      href={`tel:${business.phone}`}
                      className="text-lg text-primary hover:underline"
                    >
                      {business.phone}
                    </a>
                    <p className="text-sm text-muted-foreground">
                      Call us for immediate assistance
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href={`mailto:${business.email}`}
                      className="text-primary hover:underline"
                    >
                      {business.email}
                    </a>
                    <p className="text-sm text-muted-foreground">
                      We respond within 24 hours
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Service Area</h3>
                    <p>
                      {business.address.city}, {business.address.state}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Serving {business.serviceAreas.slice(0, 5).join(", ")} and more
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Business Hours</h3>
                    <div className="space-y-1 text-sm">
                      <p>Monday - Friday: {business.hours.weekdays}</p>
                      <p>Saturday: {business.hours.saturday}</p>
                      <p>Sunday: {business.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Info */}
              <div className="mt-8 p-6 bg-muted/50 rounded-lg">
                <h3 className="font-semibold mb-3">Why Contact Us?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Free energy assessments and estimates</li>
                  <li>✓ No-pressure consultations</li>
                  <li>✓ Licensed and insured professionals</li>
                  <li>✓ Financing options available</li>
                  <li>✓ Satisfaction guaranteed</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
