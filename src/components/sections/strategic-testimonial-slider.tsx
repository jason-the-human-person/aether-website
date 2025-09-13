'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, Play } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Property Owner",
    location: "Sea Point",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Aether Nest Estates transformed my property investment completely. They increased my rental income by 35% in just 6 months while I literally did nothing. The peace of mind is priceless.",
    highlight: "35% income increase in 6 months",
    propertyType: "2-bedroom apartment",
    monthlyIncome: "R28,000",
    videoUrl: "/testimonials/sarah-mitchell"
  },
  {
    id: 2,
    name: "David Chen",
    role: "International Investor",
    location: "Camps Bay",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Living in London, I was worried about managing my Cape Town property. Aether Nest Estates handles everything perfectly. I get detailed reports monthly and my property has never been more profitable.",
    highlight: "Perfect for international investors",
    propertyType: "3-bedroom villa",
    monthlyIncome: "R45,000",
    videoUrl: "/testimonials/david-chen"
  },
  {
    id: 3,
    name: "Jennifer Williams",
    role: "Retired Teacher",
    location: "Southern Suburbs",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "After years of dealing with difficult tenants and maintenance issues, I finally found Aether Nest Estates. They screen tenants so well that I've had zero problems. My property is now a true passive income source.",
    highlight: "Zero tenant problems in 2 years",
    propertyType: "Family home",
    monthlyIncome: "R22,000",
    videoUrl: "/testimonials/jennifer-williams"
  },
  {
    id: 4,
    name: "Michael Rodriguez",
    role: "Business Owner",
    location: "City Bowl",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The transparency and communication from Aether Nest Estates is outstanding. I know exactly what's happening with my property at all times. They've exceeded every expectation I had.",
    highlight: "Outstanding transparency & communication",
    propertyType: "Luxury apartment",
    monthlyIncome: "R38,000",
    videoUrl: "/testimonials/michael-rodriguez"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Property Developer",
    location: "Atlantic Seaboard",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "I've worked with many property management companies, but Aether Nest Estates is in a league of their own. Their local market knowledge and attention to detail is unmatched. My properties have never performed better.",
    highlight: "Unmatched local market knowledge",
    propertyType: "Multiple properties",
    monthlyIncome: "R120,000+",
    videoUrl: "/testimonials/lisa-thompson"
  }
];

export default function StrategicTestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance slider
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Property Owners{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Choose Aether Nest Estates
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real property owners say about their experience with us.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="relative max-w-6xl mx-auto">
          <div 
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Testimonial Content */}
              <div className="space-y-6">
                {/* Quote Icon */}
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full flex items-center justify-center">
                  <Quote className="w-8 h-8 text-white" />
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed text-white">
                  "{currentTestimonial.text}"
                </blockquote>

                {/* Highlight */}
                <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg p-4 border border-cyan-400/30">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-semibold text-cyan-300">{currentTestimonial.highlight}</span>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <Image
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full border-2 border-white/30"
                  />
                  <div>
                    <h4 className="text-xl font-semibold text-white">{currentTestimonial.name}</h4>
                    <p className="text-white/70">{currentTestimonial.role} • {currentTestimonial.location}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Property Details */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                  <div>
                    <p className="text-white/60 text-sm">Property Type</p>
                    <p className="text-white font-medium">{currentTestimonial.propertyType}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Monthly Income</p>
                    <p className="text-white font-medium text-green-400">{currentTestimonial.monthlyIncome}</p>
                  </div>
                </div>
              </div>

              {/* Video/Image Section */}
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-white/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 group">
                      <Play className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition-transform duration-300" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-white text-sm font-medium">Watch {currentTestimonial.name}'s full story</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-cyan-400 scale-125' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">150+</div>
              <div className="text-white/70 text-sm">Happy Property Owners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">98.7%</div>
              <div className="text-white/70 text-sm">Occupancy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">R18M</div>
              <div className="text-white/70 text-sm">Properties Under Management</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">5★</div>
              <div className="text-white/70 text-sm">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

