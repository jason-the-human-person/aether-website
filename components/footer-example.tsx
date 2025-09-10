import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Building,
  Mail,
  MapPin,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ChevronRight
} from 'lucide-react';
import { Separator } from "@/components/ui/separator";

interface FooterLink {
  text: string;
  url: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  logo?: {
    src: string;
    alt: string;
    title: string;
    url: string;
  };
  tagline?: string;
  menuItems?: FooterSection[];
  contactInfo?: {
    address: string;
    phone: string;
    email: string;
  };
  copyright?: string;
  bottomLinks?: FooterLink[];
}

const Footer: React.FC<FooterProps> = ({
  logo = {
    src: "/images/logo.svg",
    alt: "Aether Nest Estates",
    title: "Aether Nest Estates",
    url: "/",
  },
  tagline = "Exceptional Property Management for Discerning Clients",
  menuItems = [
    {
      title: "Services",
      links: [
        { text: "Property Management", url: "/services/management" },
        { text: "Luxury Rentals", url: "/services/rentals" },
        { text: "Investment Properties", url: "/services/investments" },
        { text: "Concierge Services", url: "/services/concierge" },
        { text: "Property Maintenance", url: "/services/maintenance" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "About Us", url: "/about" },
        { text: "Our Team", url: "/team" },
        { text: "Testimonials", url: "/testimonials" },
        { text: "Careers", url: "/careers" },
        { text: "Press Releases", url: "/press" },
      ],
    },
    {
      title: "Resources",
      links: [
        { text: "Market Insights", url: "/insights" },
        { text: "Property Guides", url: "/guides" },
        { text: "FAQ", url: "/faq" },
        { text: "Blog", url: "/blog" },
      ],
    },
  ],
  contactInfo = {
    address: "123 Luxury Avenue, Suite 500, Cape Town, South Africa",
    phone: "+27 21 418 4035",
    email: "info@aethernest.co.za",
  },
  copyright = "© 2024 Aether Nest Estates. All rights reserved.",
  bottomLinks = [
    { text: "Privacy Policy", url: "/privacy" },
    { text: "Terms of Service", url: "/terms" },
    { text: "Cookie Policy", url: "/cookies" },
  ],
}) => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut" as any // Temporarily cast to any
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-blue-50/50 to-blue-100/30 dark:from-blue-950/20 dark:to-blue-900/10 border-t border-blue-200/50 dark:border-blue-800/30">
      <div className="container mx-auto px-6 py-16">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-4"
        >
          {/* Logo and Company Info */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <Link href={logo.url} className="inline-block">
              <div className="flex items-center gap-3">
                <Building className="h-8 w-8 text-blue-700 dark:text-blue-400" />
                <span className="text-xl font-serif tracking-wide text-blue-900 dark:text-blue-50">
                  {logo.title}
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-blue-800/80 dark:text-blue-200/80 font-light max-w-xs">
              {tagline}
            </p>
            
            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                <span className="text-sm text-blue-800/80 dark:text-blue-200/80">
                  {contactInfo.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-700 dark:text-blue-400" />
                <a 
                  href={`tel:${contactInfo.phone.replace(/\D/g, '')}`}
                  className="text-sm text-blue-800/80 dark:text-blue-200/80 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-700 dark:text-blue-400" />
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-sm text-blue-800/80 dark:text-blue-200/80 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Menu Items */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
              {menuItems.map((section, index) => (
                <div key={index}>
                  <h3 className="font-serif text-lg font-medium text-blue-900 dark:text-blue-100 mb-5">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link 
                          href={link.url}
                          className="group flex items-center text-sm text-blue-800/80 dark:text-blue-200/80 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                        >
                          <ChevronRight className="h-3 w-3 mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <h3 className="font-serif text-lg font-medium text-blue-900 dark:text-blue-100 mb-5">
              Stay Informed
            </h3>
            <p className="text-sm text-blue-800/80 dark:text-blue-200/80 mb-4">
              Subscribe to our newsletter for exclusive property insights and market updates.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full rounded-md border border-blue-200 dark:border-blue-800 bg-white/80 dark:bg-blue-950/50 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:text-blue-100 dark:placeholder:text-blue-400/70"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-md bg-blue-700 dark:bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Subscribe
              </button>
            </form>
            
            <div className="mt-8">
              <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-3">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                {[
                  { icon: Facebook, href: "#" },
                  { icon: Twitter, href: "#" },
                  { icon: Instagram, href: "#" },
                  { icon: Linkedin, href: "#" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-200 dark:border-blue-800 bg-white/80 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
                    aria-label={`Visit our ${social.icon.name} page`}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <Separator className="my-10 bg-blue-200/50 dark:bg-blue-800/30" />

        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-sm text-blue-800/70 dark:text-blue-200/70"
        >
          <p>{copyright}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {bottomLinks.map((link, index) => (
              <Link
                key={index}
                href={link.url}
                className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

// Example usage
export default function FooterExample() {
  return <Footer />;
}
