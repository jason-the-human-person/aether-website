'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/for-owners', label: 'For Owners' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/insights', label: 'Insights' },
  { href: '/about', label: 'About Us' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // This code only runs on the client after hydration
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use a consistent base class that matches server and client
  // On server and initial client render, always use 'bg-white'
  // Only apply scroll styles after component is mounted
  const headerClasses = `fixed top-0 z-50 w-full transition-all duration-300 ${isMounted && isScrolled
      ? 'bg-white/95 shadow-lg backdrop-blur-md border-b border-amber-100'
      : 'bg-white'
    }`;

  const DesktopNav = () => (
    <>
      {navLinks.map((link) => (
        <div key={link.href} className="relative group">
          <Link href={link.href} passHref>
            <Button
              variant="link"
              className="text-base font-medium text-gray-700 transition-all duration-300 hover:text-amber-600 flex items-center gap-1"
            >
              {link.label}
            </Button>
          </Link>
        </div>
      ))}
    </>
  );

  const MobileNav = () => (
    <div className="flex flex-col space-y-6">
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} passHref>
          <Button
            variant="link"
            className="text-xl h-auto font-medium text-gray-700 hover:text-amber-600 justify-start transition-all duration-300 hover:translate-x-2 w-full text-left"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </Button>
        </Link>
      ))}
    </div>
  );

  return (
    <header className={headerClasses}>
      <div className="container mx-auto flex h-20 items-center px-4 md:px-6">
        {/* Logo - Left side */}
        <Link href="/" className="flex items-center space-x-3 hover:scale-105 transition-transform duration-300">
          <Image
            key="desktop-logo"
            src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/logo_name-F3TPOT7GcNscnatHgUZA7WQnsLnUVv.png"
            alt="Aether Nest Estates"
            width={200}
            height={60}
            priority
            className="block"
          />
        </Link>

        {/* Navigation - Center-right */}
        <nav className="hidden items-center space-x-6 md:flex flex-1 justify-center mr-12">
          <DesktopNav />
        </nav>

        {/* Login and Phone - Far right */}
        <div className="hidden md:flex items-center space-x-4 ml-auto">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Phone className="w-4 h-4" />
            <span>+27 21 418 4035</span>
          </div>
          <Link href="/login" passHref>
            <Button
              variant="link"
              className="text-base font-hard text-gray-600 hover:text-amber-600 transition-colors duration-300"
            >
              Login
            </Button>
          </Link>
        </div>

        {/* Mobile menu button - Right side on mobile */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden ml-auto">
            <Button
              variant="ghost"
              size="icon"
              className="transition-all duration-300 hover:scale-110 text-gray-700"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full bg-white">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-8">
                <Link
                  href="/"
                  className="flex items-center hover:scale-105 transition-transform duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Image
                    key="mobile-logo"
                    src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/logo_bird-wOlQdltWcuLLUAP3afWOFzrj9Pj14G.png"
                    alt="Aether Nest Estates"
                    width={160}
                    height={50}
                    priority
                    className="block"
                  />
                </Link>
              </div>
              <nav className="flex-1 space-y-4">
                <MobileNav />
              </nav>
              <div className="border-t pt-4 space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+27 21 418 4035</span>
                </div>
                <Link href="/login" passHref>
                  <Button
                    variant="link"
                    className="text-sm font-medium text-gray-600 hover:text-gray-900 p-0 h-auto"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
