'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const heroSlides = [
  {
    src: "https://sok9nlfin9eowho5.public.blob.vercel-storage.com/eaglesky-vO77w9cxzBsrCFQZlIwVeSYNQvoMvN.png",
    alt: "Aether Nest Estates Hero - Cape Town Luxury Property",
    title: "Relax.",
    subtitle: "We've Got This.",
    description: "Cape Town's Trusted Partner in Premium Property Management. We specialise in managing short-term and mid-term rental properties throughout Cape Town, from luxury villas on the Atlantic Seaboard to stylish City Bowl apartments and family homes in the Southern Suburbs."
  },
  {
    src: "https://sok9nlfin9eowho5.public.blob.vercel-storage.com/livingroom-Qa6skbPiSGEiIF2FxnwCflFAaMPCGB.png",
    alt: "Aether Nest Estates Hero - Modern Interior Design",
    title: "Luxury Living.",
    subtitle: "Effortlessly Managed.",
    description: "Experience the perfect blend of luxury and convenience. Our premium property management service ensures your high-end properties are impeccably maintained and professionally managed, delivering exceptional returns while you enjoy peace of mind."
  },
  {
    src: "https://sok9nlfin9eowho5.public.blob.vercel-storage.com/hero-aePy09zG9Jjh9FwbLchLw3DpVBiPrY.png",
    alt: "Aether Nest Estates Hero - Cape Town Beachfront Property",
    title: "Prime Locations.",
    subtitle: "Maximum Returns.",
    description: "From the iconic Atlantic Seaboard to the vibrant City Bowl, we manage properties in Cape Town's most sought-after locations. Our local expertise and global standards ensure your investment thrives in the Mother City's competitive market."
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Ensure the first client render matches the server output
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Start auto-advance only after hydration
  useEffect(() => {
    if (!isMounted) return;
    setIsAutoPlaying(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [isMounted]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  if (!isMounted) {
    // Static, deterministic markup to match server HTML on first client render
    const slide = heroSlides[0];
    return (
      <section className="relative w-full min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={slide.src}
            alt="Hero slide 1"
            fill
            className="object-cover transition-opacity duration-1000"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 opacity-60"></div>
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-2xl md:text-4xl lg:text-6xl font-display font-bold tracking-tight mb-0 md:mb-6 text-white" style={{ filter: 'drop-shadow(rgba(37, 99, 235, 0.4) 0px 4px 3px) drop-shadow(rgb(17, 24, 39) 0px 2px 2px)' }}>
                  {slide.title}
                </h1>
                <h1 className="text-2xl md:text-4xl lg:text-6xl font-display font-bold tracking-tight mb-0 md:mb-6 text-white" style={{ filter: 'drop-shadow(rgba(37, 99, 235, 0.4) 0px 4px 3px) drop-shadow(rgb(17, 24, 39) 0px 2px 2px)' }}>
                  {slide.subtitle}
                </h1>
                <p className="max-w-[700px] mx-auto lg:mx-0 text-sm text-white md:text-lg lg:text-xl mb-3 md:mb-8 leading-relaxed" style={{ filter: 'drop-shadow(rgba(37, 99, 235, 0.4) 0px 4px 3px) drop-shadow(rgb(17, 24, 39) 0px 2px 2px)' }}>
                  {slide.description}
                </p>
                <div className="flex flex-row gap-3 md:gap-4 justify-center lg:justify-start">
                  <Link href="/quote">
                    <Button size="lg" className="warm-cta-button px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-medium btn-animate border-0">
                      Get Started
                    </Button>
                  </Link>
                  <Link href="/for-owners">
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900 px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-medium backdrop-blur-sm bg-white/10">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide.src}
            alt="Hero slide 1"
            fill
            className="object-cover transition-opacity duration-1000"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 opacity-60"></div>
        </div>
      ))}

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-2xl md:text-4xl lg:text-6xl font-display font-bold tracking-tight mb-0 md:mb-6 animate-fade-in-up animate-stagger-2 text-white" style={{ filter: 'drop-shadow(rgba(37, 99, 235, 0.4) 0px 4px 3px) drop-shadow(rgb(17, 24, 39) 0px 2px 2px)' }}>
                {heroSlides[currentSlide].title}
              </h1>
              <h1 className="text-2xl md:text-4xl lg:text-6xl font-display font-bold tracking-tight mb-0 md:mb-6 animate-fade-in-up animate-stagger-2 text-white" style={{ filter: 'drop-shadow(rgba(37, 99, 235, 0.4) 0px 4px 3px) drop-shadow(rgb(17, 24, 39) 0px 2px 2px)' }}>
                {heroSlides[currentSlide].subtitle}
              </h1>
              <p className="max-w-[700px] mx-auto lg:mx-0 text-sm text-white md:text-lg lg:text-xl mb-3 md:mb-8 leading-relaxed animate-fade-in-up animate-stagger-3" style={{ filter: 'drop-shadow(rgba(37, 99, 235, 0.4) 0px 4px 3px) drop-shadow(rgb(17, 24, 39) 0px 2px 2px)' }}>
                {heroSlides[currentSlide].description}
              </p>
              <div className="flex flex-row gap-3 md:gap-4 justify-center lg:justify-start animate-fade-in-up animate-stagger-4">
                <Link href="/quote">
                  <Button size="lg" className="warm-cta-button px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-medium btn-animate border-0 animate-glow-pulse">
                    Get Started
                  </Button>
                </Link>
                <Link href="/for-owners">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900 px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-medium btn-animate backdrop-blur-sm bg-white/10">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
} 
