import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-gray-600 hover:text-amber-600 transition-colors">Services</Link></li>
              <li><Link href="/for-owners" className="text-gray-600 hover:text-amber-600 transition-colors">For Owners</Link></li>
              <li><Link href="/pricing" className="text-gray-600 hover:text-amber-600 transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-amber-600 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-600 hover:text-amber-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Cities</h3>
            <ul className="space-y-2">
              <li><Link href="/cape-town" className="text-gray-600 hover:text-amber-600 transition-colors">Cape Town</Link></li>
              <li><Link href="/johannesburg" className="text-gray-600 hover:text-amber-600 transition-colors">Johannesburg</Link></li>
              <li><Link href="/durban" className="text-gray-600 hover:text-amber-600 transition-colors">Durban</Link></li>
              <li><Link href="/pretoria" className="text-gray-600 hover:text-amber-600 transition-colors">Pretoria</Link></li>
              <li><Link href="/umhlanga" className="text-gray-600 hover:text-amber-600 transition-colors">Umhlanga</Link></li>
            </ul>
          </div>

          {/* Property Owners */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Property Owners</h3>
            <ul className="space-y-2">
              <li><Link href="/submit-property" className="text-gray-600 hover:text-amber-600 transition-colors">Submit Your Property</Link></li>
              <li><Link href="/sell-property" className="text-gray-600 hover:text-amber-600 transition-colors">Sell Your Property</Link></li>
              <li><Link href="/why-us" className="text-gray-600 hover:text-amber-600 transition-colors">Why Us</Link></li>
              <li><Link href="/interior-design" className="text-gray-600 hover:text-amber-600 transition-colors">Interior Design</Link></li>
            </ul>
          </div>

          {/* Agents */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Agents</h3>
            <ul className="space-y-2">
              <li><Link href="/referral-program" className="text-gray-600 hover:text-amber-600 transition-colors">Referral Program</Link></li>
              <li><Link href="/booking-agents" className="text-gray-600 hover:text-amber-600 transition-colors">Booking Agents</Link></li>
            </ul>
          </div>

          {/* Guests */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Guests</h3>
            <ul className="space-y-2">
              <li><Link href="/stay-with-us" className="text-gray-600 hover:text-amber-600 transition-colors">Stay With Us</Link></li>
            </ul>
          </div>

          {/* Keep in Touch */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Keep in Touch</h3>
            <p className="text-gray-600 mb-4">Stay up to date with all our latest news and offers.</p>
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="w-full"
              />
              <Button className="w-full warm-cta-button">
                Submit
              </Button>
            </div>
          </div>
        </div>

        {/* Accreditation */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <div className="text-center">
            <h4 className="font-bold text-gray-900 mb-4">Accredited with</h4>
            <div className="flex justify-center space-x-8">
              <div className="text-gray-600 font-semibold">SATSA</div>
              <div className="text-gray-600 font-semibold">SASTRA BUSINESS MEMBER</div>
              <div className="text-gray-600 font-semibold">Cape Town&apos;s TOURISM</div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-600">
              <div className="font-bold text-gray-900">AETHER NEST ESTATES</div>
              <div>123 Main Street, Cape Town, South Africa</div>
              <div>info@aethernest.com</div>
              <div>+27 21 418 4035</div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Copyright 2015-2023 Aether Nest Estates. All rights reserved.
              </div>
              <div className="flex space-x-4 text-sm">
                <Link href="/privacy-policy" className="text-gray-600 hover:text-amber-600">Privacy Policy</Link>
                <Link href="/terms-conditions" className="text-gray-600 hover:text-amber-600">Terms & Conditions</Link>
                <Link href="/paia-popi" className="text-gray-600 hover:text-amber-600">PAIA/POPI</Link>
              </div>
            </div>

            <div className="flex space-x-4">
              <Link href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-amber-600 transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

