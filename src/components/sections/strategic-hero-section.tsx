'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Shield, TrendingUp, Clock, CheckCircle, Star } from 'lucide-react';

export default function StrategicHeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/eaglesky-vO77w9cxzBsrCFQZlIwVeSYNQvoMvN.png"
          alt="Cape Town Luxury Property Management"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-blue-900/60 to-slate-800/80"></div>
      </div>

      <div className="relative container mx-auto px-4 md:px-6 py-8 md:py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center min-h-[80vh]">
          {/* Left Column - Main Content */}
          <div className={`space-y-6 md:space-y-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            {/* Trust Signal */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 md:px-4 py-2 text-white/90 text-xs md:text-sm font-medium">
              <Shield className="w-3 h-3 md:w-4 md:h-4 text-green-400" />
              <span>Trusted by 150+ Property Owners in Cape Town</span>
            </div>

            {/* Main Headline - UVP Focused */}
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                We Protect Your Investment and{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  Maximize Your Returns
                </span>
                <br />
                <span className="text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white/90 font-medium">
                  Effortlessly.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-white/80 leading-relaxed max-w-2xl">
                Stop losing sleep over tenant calls and vacancy periods. Our proven system delivers{' '}
                <span className="font-semibold text-white">30% higher returns</span> with{' '}
                <span className="font-semibold text-white">zero stress</span> for you.
              </p>
            </div>

            {/* Pain Point Agitation */}
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6 backdrop-blur-sm">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Every day your property sits vacant costs you money</h3>
                  <p className="text-white/80 text-sm">
                    Un-screened tenants are a risk to your investment. Late-night maintenance calls steal your peace of mind. 
                    Complex tenancy laws threaten your returns.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Promise */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="text-white font-medium">24/7 management with rigorous 10-point tenant screening</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="text-white font-medium">98.7% occupancy rate with consistent cash flow</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="text-white font-medium">Complete legal compliance and transparent reporting</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Link href="/rental-appraisal">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
                >
                  Get Free Rental Appraisal
                  <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                </Button>
              </Link>
              <Link href="/case-studies">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-white/30 text-white hover:bg-white/10 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full backdrop-blur-sm transition-all duration-300 w-full sm:w-auto"
                >
                  See Success Stories
                </Button>
              </Link>
            </div>

            {/* Social Proof Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 pt-6 md:pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">R18M</div>
                <div className="text-white/70 text-xs md:text-sm">Damage Protection</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">98.7%</div>
                <div className="text-white/70 text-xs md:text-sm">Occupancy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">24/7</div>
                <div className="text-white/70 text-xs md:text-sm">Local Support</div>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Calculator Preview */}
          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'} delay-300 mt-8 lg:mt-0`}>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20">
              <div className="text-center mb-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Get Your Free Rental Appraisal</h3>
                <p className="text-gray-600 text-sm md:text-base">Discover what your property could earn with our management</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Apartment</option>
                    <option>House</option>
                    <option>Townhouse</option>
                    <option>Villa</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Atlantic Seaboard</option>
                    <option>City Bowl</option>
                    <option>Southern Suburbs</option>
                    <option>Northern Suburbs</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>1 Bedroom</option>
                    <option>2 Bedrooms</option>
                    <option>3 Bedrooms</option>
                    <option>4+ Bedrooms</option>
                  </select>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-3 text-lg font-semibold rounded-lg">
                  Calculate My Potential Income
                </Button>
              </div>
              
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-2 text-green-800">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-semibold">Estimated Monthly Income: R25,000 - R35,000</span>
                </div>
                <p className="text-green-700 text-sm mt-1">Based on similar properties in your area</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements for Visual Interest */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-32 h-32 bg-cyan-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
    </section>
  );
}

