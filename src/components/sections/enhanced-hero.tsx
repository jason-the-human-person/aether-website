'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, Pause, Sparkles, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollAnimation, TextReveal, ParallaxContainer } from '@/components/scroll-animations';
import Link from 'next/link';

const heroSlides = [
  {
    src: "https://sok9nlfin9eowho5.public.blob.vercel-storage.com/eaglesky-vO77w9cxzBsrCFQZlIwVeSYNQvoMvN.png",
    alt: "Aether Nest Estates Hero - Cape Town Luxury Property",
    title: "Relax.",
    subtitle: "We've Got This.",
    description: "Cape Town's Trusted Partner in Premium Property Management. We specialise in managing short-term and mid-term rental properties throughout Cape Town, from luxury villas on the Atlantic Seaboard to stylish City Bowl apartments and family homes in the Southern Suburbs.",
    accent: "🏔️",
    color: "from-blue-600 to-indigo-700",
    gradient: "from-blue-600/80 via-indigo-700/60 to-purple-800/40"
  },
  {
    src: "https://sok9nlfin9eowho5.public.blob.vercel-storage.com/livingroom-Qa6skbPiSGEiIF2FxnwCflFAaMPCGB.png",
    alt: "Aether Nest Estates Hero - Modern Interior Design",
    title: "Luxury Living.",
    subtitle: "Effortlessly Managed.",
    description: "Experience the perfect blend of luxury and convenience. Our premium property management service ensures your high-end properties are impeccably maintained and professionally managed, delivering exceptional returns while you enjoy peace of mind.",
    accent: "✨",
    color: "from-indigo-600 to-purple-700",
    gradient: "from-indigo-600/80 via-purple-700/60 to-pink-800/40"
  },
  {
    src: "https://sok9nlfin9eowho5.public.blob.vercel-storage.com/hero-aePy09zG9Jjh9FwbLchLw3DpVBiPrY.png",
    alt: "Aether Nest Estates Hero - Cape Town Beachfront Property",
    title: "Prime Locations.",
    subtitle: "Maximum Returns.",
    description: "From the iconic Atlantic Seaboard to the vibrant City Bowl, we manage properties in Cape Town's most sought-after locations. Our local expertise and global standards ensure your investment thrives in the Mother City's competitive market.",
    accent: "🌊",
    color: "from-purple-600 to-pink-700",
    gradient: "from-purple-600/80 via-pink-700/60 to-rose-800/40"
  }
];

export default function EnhancedHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  // Scroll tracking for parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-advance carousel with play/pause functionality
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const currentSlideData = heroSlides[currentSlide];

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden website-hero">
      {/* Enhanced background particles with scroll parallax */}
      <ParallaxContainer speed={0.3} className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float-gentle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
              transform: `translateY(${scrollY * 0.1}px)`
            }}
          />
        ))}
      </ParallaxContainer>

      {/* Carousel Images with enhanced parallax */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1500 ease-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          <ParallaxContainer speed={0.2}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className={`object-cover transition-all duration-2000 ease-out ${
                heroImageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: `scale(${1.1 + mousePosition.x * 0.03}) translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`
              }}
              priority={index === 0}
              onLoad={() => {
                if (index === 0) setHeroImageLoaded(true);
              }}
            />
          </ParallaxContainer>
          
          {/* Enhanced gradient overlays */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}></div>
          <div className="absolute inset-0 bg-black/30"></div>
          
          {/* Dynamic mesh gradient with mouse tracking */}
          <div 
            className="absolute inset-0 opacity-40"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255,255,255,0.15) 0%, transparent 50%)`
            }}
          />
          
          {/* Animated geometric patterns */}
          <div className="absolute inset-0 opacity-20">
            <div 
              className="absolute top-1/4 left-1/4 w-32 h-32 border border-white/30 rotate-45 animate-spin"
              style={{ animationDuration: '20s' }}
            />
            <div 
              className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-white/20 rotate-12 animate-pulse"
              style={{ animationDuration: '3s' }}
            />
          </div>
        </div>
      ))}
      
      {/* Enhanced Content with advanced animations */}
      <div className="relative container mx-auto px-4 md:px-6 text-center flex flex-col justify-center items-center h-full z-10">
        {/* Floating accent icon with enhanced animation */}
        <ScrollAnimation animation="bounceIn" delay={200}>
          <div className="text-8xl mb-6 floating-element animate-bounce-in relative">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
            <div className="relative z-10">
              {currentSlideData.accent}
            </div>
          </div>
        </ScrollAnimation>
        
        <div className="flex flex-col items-center justify-center mb-8">
          <TextReveal direction="up" delay={400}>
            <h1 className="hero-title-mobile font-display font-bold tracking-tight mb-4 text-white relative" 
                style={{ 
                  filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.4))',
                  textShadow: '0 0 40px rgba(255,255,255,0.3)'
                }}>
              <span className="relative inline-block">
                {currentSlideData.title}
                <div className="absolute -inset-2 bg-gradient-to-r from-white/30 to-transparent blur-lg opacity-50 rounded-xl"></div>
                <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-white/60 to-transparent rounded-full transform scale-x-0 animate-[scale-x-100_1.2s_ease-out_0.6s_forwards]"></div>
              </span>
            </h1>
          </TextReveal>
          
          <TextReveal direction="up" delay={600}>
            <h2 className="hero-subtitle-mobile font-display font-bold tracking-tight text-white/95 relative" 
                style={{ 
                  filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.4))',
                  textShadow: '0 0 30px rgba(255,255,255,0.2)'
                }}>
              <span className="relative inline-block">
                {currentSlideData.subtitle}
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-white/50 to-transparent rounded-full transform scale-x-0 animate-[scale-x-100_1s_ease-out_0.8s_forwards]"></div>
              </span>
            </h2>
          </TextReveal>
        </div>
        
        <TextReveal direction="up" delay={800}>
          <p className="max-w-[900px] mx-auto text-lg md:text-xl lg:text-2xl mb-10 leading-relaxed text-white/95 px-8 py-6 rounded-3xl glass-card-strong backdrop-blur-2xl" 
             style={{ 
               filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.3))',
               background: 'rgba(255, 255, 255, 0.1)',
               backdropFilter: 'blur(20px)',
               border: '1px solid rgba(255, 255, 255, 0.2)'
             }}>
            {currentSlideData.description}
          </p>
        </TextReveal>
        
        <ScrollAnimation animation="revealScale" delay={1000}>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/quote">
              <Button size="lg" className="cta-button group relative overflow-hidden hover-lift">
                <span className="relative z-10 flex items-center gap-3 text-lg font-semibold">
                  <Sparkles className="w-6 h-6 group-hover:animate-spin" />
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </Button>
            </Link>
            
            <Link href="/for-owners">
              <Button variant="outline" size="lg" className="border-2 border-white/70 text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-medium rounded-full backdrop-blur-sm bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-white/25 group relative overflow-hidden hover-lift">
                <span className="relative z-10 flex items-center gap-3">
                  <Star className="w-6 h-6 group-hover:text-yellow-400 transition-colors duration-300" />
                  Learn More
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </Button>
            </Link>
          </div>
        </ScrollAnimation>
      </div>

      {/* Enhanced Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 transform -translate-y-1/2 glass-card-strong text-white p-5 rounded-2xl transition-all duration-500 hover:scale-110 hover:bg-white/30 group z-20 hover-lift"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-7 h-7 group-hover:-translate-x-1 transition-transform duration-300" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 transform -translate-y-1/2 glass-card-strong text-white p-5 rounded-2xl transition-all duration-500 hover:scale-110 hover:bg-white/30 group z-20 hover-lift"
        aria-label="Next slide"
      >
        <ChevronRight className="w-7 h-7 group-hover:translate-x-1 transition-transform duration-300" />
      </button>

      {/* Enhanced Play/Pause Button */}
      <button
        onClick={togglePlayPause}
        className="absolute top-8 right-8 glass-card-strong text-white p-4 rounded-2xl transition-all duration-500 hover:scale-110 hover:bg-white/30 group z-20 hover-lift"
        aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <Play className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
        )}
      </button>

      {/* Enhanced Progress Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-6 z-20">
        <div className="flex space-x-4">
          {heroSlides.map((slide, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative overflow-hidden rounded-full transition-all duration-500 group ${
                index === currentSlide 
                  ? 'w-16 h-5 bg-white' 
                  : 'w-5 h-5 bg-white/50 hover:bg-white/75 hover:scale-125'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            >
              {/* Progress bar for active slide */}
              {index === currentSlide && isPlaying && (
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 rounded-full"
                  style={{
                    animation: 'progress-bar 6s linear infinite',
                    width: '0%'
                  }}
                />
              )}
              
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            </button>
          ))}
        </div>
        
        {/* Enhanced slide counter */}
        <div className="text-white/90 text-sm font-medium glass-card-strong px-4 py-2 rounded-full backdrop-blur-sm">
          {currentSlide + 1} / {heroSlides.length}
        </div>
      </div>

      {/* Add the progress bar animation */}
      <style jsx>{`
        @keyframes progress-bar {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes scale-x-100 {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}

