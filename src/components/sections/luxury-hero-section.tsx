'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue } from 'framer-motion';
import { Building2, ChevronRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InViewProps {
  children: React.ReactNode;
  delay?: number;
}

function FadeInView({ children, delay = 0 }: InViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.7, 
        ease: [0.22, 1, 0.36, 1],
        delay 
      }}
    >
      {children}
    </motion.div>
  );
}

export default function LuxuryHeroSection() {
  const dragX = useMotionValue(0);
  const properties = [
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
      location: "Camps Bay, Cape Town",
      title: "Oceanfront Villa",
      price: "$5,200,000"
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
      location: "Clifton, Cape Town",
      title: "Luxury Penthouse",
      price: "$3,800,000"
    },
    {
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
      location: "Constantia, Cape Town",
      title: "Wine Estate Residence",
      price: "$7,100,000"
    }
  ];

  return (
    <main className="bg-background text-foreground">
      <section className="relative overflow-hidden">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background z-10" />
        
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1528913775512-624d24b27b96?q=80&w=2069&auto=format&fit=crop" 
            alt="Cape Town Luxury Properties"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Hero content */}
        <div className="relative z-20 pt-32 pb-20 px-6 md:px-12 lg:px-24 min-h-[90vh] flex flex-col justify-center max-w-7xl mx-auto">
          <FadeInView>
            <div className="inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm border border-white/10 rounded-full py-1.5 px-4 text-white/90 mb-6">
              <Building2 className="h-4 w-4" />
              <span className="text-sm font-light tracking-wide">Cape Town's Premier Property Management</span>
            </div>
          </FadeInView>

          <FadeInView delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light tracking-tight text-white max-w-3xl">
              Exceptional Properties for <span className="italic">Extraordinary</span> Lives
            </h1>
          </FadeInView>

          <FadeInView delay={0.2}>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl font-light leading-relaxed">
              Discover Cape Town's most prestigious properties, managed with uncompromising attention to detail and personalized service.
            </p>
          </FadeInView>

          <FadeInView delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-white/90 transition-colors"
              >
                Explore Properties
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                Our Services <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Featured properties section */}
      <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-2">Featured Properties</h2>
              <h3 className="text-3xl font-serif">Exceptional Residences</h3>
            </div>
            <Link 
              href="#" 
              className="text-sm flex items-center hover:underline underline-offset-4 transition-all"
            >
              View All Properties <ChevronRight className="ml-1 h-3 w-3" />
            </Link>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <FadeInView key={index} delay={0.1 * index}>
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                  <Image 
                    src={property.image} 
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{property.location}</span>
                </div>
                <h4 className="text-xl font-medium">{property.title}</h4>
                <p className="mt-1 text-lg font-light">{property.price}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </section>
    </main>
  );
}

