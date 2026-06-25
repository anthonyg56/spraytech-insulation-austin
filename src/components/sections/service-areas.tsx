import { MapPin } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export function ServiceAreas() {
  const { business } = siteConfig;

  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Service Areas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We proudly serve {business.address.city} and the surrounding communities
            in the Greater Austin area.
          </p>
        </div>

        <div className="bg-muted/30 rounded-2xl p-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {business.serviceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 bg-background rounded-lg px-4 py-3 shadow-sm"
              >
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">{area}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don&apos;t see your area? Give us a call at{' '}
            <a href={`tel:${business.phone}`} className="text-primary font-medium hover:underline">
              {business.phone}
            </a>{' '}
            — we may still be able to help!
          </p>
        </div>
      </div>
    </section>
  );
}
