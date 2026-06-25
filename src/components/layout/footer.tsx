import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export function Footer() {
  const { business, services, social } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">{business.name}</h3>
            <p className="text-sm opacity-90 mb-4">{business.tagline}</p>
            <div className="space-y-2 text-sm">
              <a
                href={`tel:${business.phone}`}
                className="flex items-center gap-2 hover:opacity-80"
              >
                <Phone className="h-4 w-4" />
                {business.phone}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center gap-2 hover:opacity-80"
              >
                <Mail className="h-4 w-4" />
                {business.email}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>
                  {business.address.city}, {business.address.state}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5" />
                <span>Mon-Fri: {business.hours.weekdays}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:opacity-80 hover:underline"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="hover:opacity-80 hover:underline font-medium">
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-lg font-bold mb-4">Service Areas</h3>
            <ul className="space-y-1 text-sm">
              {business.serviceAreas.map((area) => (
                <li key={area} className="opacity-90">
                  {area}, {business.address.state}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-80 hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:opacity-80 hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-80 hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-80 hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:opacity-80 hover:underline">
                  Reviews & FAQ
                </Link>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="mt-6 space-y-1 text-xs opacity-80">
              <p>Licensed: {business.license}</p>
              <p>{business.insurance}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            © {currentYear} {business.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                Facebook
              </a>
            )}
            {social.google && (
              <a href={social.google} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                Google
              </a>
            )}
            {social.yelp && (
              <a href={social.yelp} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                Yelp
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
