'use client';

import Link from 'next/link';
import { Phone, Menu } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { siteConfig } from '@/lib/config';
import { useUIStore } from '@/lib/stores/ui-store';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
  { href: '/reviews', label: 'Reviews' },
];

export function Header() {
  const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const { business } = siteConfig;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold text-primary">{business.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Phone CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={`tel:${business.phone}`}
            className="flex items-center space-x-2 text-primary font-semibold"
          >
            <Phone className="h-4 w-4" />
            <span>{business.phone}</span>
          </a>
          <Link href="/contact" className={cn(buttonVariants())}>
            Get Free Quote
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger className="md:hidden inline-flex items-center justify-center rounded-lg p-2 hover:bg-muted transition-colors">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px]">
            <nav className="flex flex-col space-y-4 mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="my-4" />
              <a
                href={`tel:${business.phone}`}
                className="flex items-center space-x-2 text-primary font-semibold text-lg"
              >
                <Phone className="h-5 w-5" />
                <span>{business.phone}</span>
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(buttonVariants(), "mt-4")}
              >
                Get Free Quote
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
