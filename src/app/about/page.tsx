import type { Metadata } from "next";
import { CheckCircle, Award, Users, Calendar, Shield, ThumbsUp } from "lucide-react";
import { CTABanner } from "@/components/layout/cta-banner";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.business.name} - Austin's trusted spray foam insulation experts since ${siteConfig.business.yearEstablished}. Licensed, insured, and committed to quality.`,
};

const values = [
  {
    icon: Shield,
    title: "Quality First",
    description: "We use only premium materials and proven techniques to ensure lasting results.",
  },
  {
    icon: ThumbsUp,
    title: "Customer Focused",
    description: "Your satisfaction is our priority. We're not done until you're happy.",
  },
  {
    icon: Award,
    title: "Expert Team",
    description: "Our BPI-certified technicians bring years of experience to every project.",
  },
];

const credentials = [
  "Licensed Insulation Contractor (TDLR #12345)",
  "BPI Certified Building Analyst",
  "Energy Star Partner",
  "Spray Foam Alliance Member",
  "EPA Lead-Safe Certified",
  "BBB Accredited Business",
];

export default function AboutPage() {
  const { business } = siteConfig;
  const yearsInBusiness = new Date().getFullYear() - business.yearEstablished;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About {business.name}
            </h1>
            <p className="text-xl text-muted-foreground">
              For over {yearsInBusiness} years, we&apos;ve been helping Austin homeowners
              save money and improve comfort with professional spray foam insulation.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  {business.name} was founded in {business.yearEstablished} with a simple
                  mission: help Austin homeowners save money on energy bills while improving
                  the comfort of their homes.
                </p>
                <p>
                  We recognized that traditional insulation methods often fall short,
                  leaving gaps and allowing air to leak through walls, attics, and crawl
                  spaces. Spray foam insulation offered a better solution — one that creates
                  a complete air seal and provides superior thermal performance.
                </p>
                <p>
                  Today, we&apos;ve helped hundreds of homeowners across the Austin area
                  cut their energy bills by up to 50%. Our team of BPI-certified professionals
                  brings expertise, attention to detail, and a commitment to customer
                  satisfaction to every project.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-muted/50 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-primary">{yearsInBusiness}+</p>
                  <p className="text-sm text-muted-foreground">Years in Business</p>
                </div>
                <div className="text-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-primary">500+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div className="text-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-primary">50%</p>
                  <p className="text-sm text-muted-foreground">Avg. Energy Savings</p>
                </div>
                <div className="text-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-primary">Lifetime</p>
                  <p className="text-sm text-muted-foreground">Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Licensed, Insured & Certified
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-4">
              {credentials.map((credential) => (
                <div
                  key={credential}
                  className="flex items-center gap-3 bg-muted/50 rounded-lg p-4"
                >
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{credential}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Start Saving?"
        subtitle="Get a free energy assessment and see how much you could save."
      />
    </>
  );
}
