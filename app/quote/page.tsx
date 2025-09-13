import React from 'react';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function QuotePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                Get a Free Management Quote
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Fill out the form below, and one of our property management experts will contact you shortly.
              </p>
            </div>
          </div>
        </section>

        <section id="quote-form" className="w-full pb-12 md:pb-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-2xl mx-auto">
              <form className="space-y-6 p-8 border rounded-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="name@example.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="(123) 456-7890" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="property-address">Property Address</Label>
                  <Textarea id="property-address" placeholder="123 Main St, Anytown, USA" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="property-type">Property Type</Label>
                  <Input id="property-type" placeholder="e.g., Single Family Home, Multi-unit" />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Submit for Quote
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree to our terms and conditions.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

