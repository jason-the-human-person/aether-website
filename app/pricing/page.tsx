import React from 'react';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Full Service Management',
    price: '8-12%',
    frequency: 'of monthly rent',
    description: 'A comprehensive package for owners who want a completely hands-off experience.',
    features: [
      'Tenant Placement & Screening',
      'Rent Collection',
      '24/7 Maintenance Coordination',
      'Regular Inspections',
      'Financial Reporting',
      'Eviction Protection',
    ],
    cta: 'Get a Custom Quote',
    href: '/quote',
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-muted">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Transparent Pricing, No Surprises
            </h1>
            <p className="max-w-[800px] mx-auto text-lg text-muted-foreground md:text-xl">
              Our pricing is simple and aligned with your success. We only get paid when you do.
            </p>
          </div>
        </section>

        <section id="pricing-plans" className="w-full py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6 flex justify-center">
            {pricingTiers.map((tier) => (
              <div key={tier.name} className="border rounded-lg shadow-lg p-8 max-w-md w-full">
                <h2 className="text-3xl font-bold mb-2">{tier.name}</h2>
                <p className="text-muted-foreground mb-6">{tier.description}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  <span className="ml-2 text-xl text-muted-foreground">{tier.frequency}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={tier.href}>
                  <Button className="w-full" size="lg">{tier.cta}</Button>
                </Link>
              </div>
            ))}
          </div>
        </section>

         <section id="contact-us" className="w-full py-12 md:py-24 bg-muted">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
                <p className="max-w-[700px] mx-auto text-lg text-muted-foreground md:text-xl mb-8">
                    Our team is ready to answer any questions you have. Contact us for a personalized consultation.
                </p>
                <Link href="/contact">
                    <Button variant="outline">
                        Contact Us
                    </Button>
                </Link>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

