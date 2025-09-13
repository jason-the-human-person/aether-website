'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Building, Shield, Award, Users } from 'lucide-react';

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemFadeIn = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function HeroSection() {
  return (
    <section className="website-hero relative overflow-hidden min-h-screen flex items-center">
      <div className="container mx-auto px-4 md:px-6 text-center flex flex-col justify-center items-center h-full z-10">
        {/* Floating accent icon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <Building className="h-5 w-5 text-white" />
            <span className="text-sm font-medium text-white/90">Cape Town's Premier Property Management</span>
          </div>
        </motion.div>
        
        {/* Main heading with enhanced typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-white leading-tight">
            <span className="block">Relax.</span>
            <span className="block text-gradient-gold">We've Got This.</span>
          </h1>
        </motion.div>
        
        {/* Enhanced subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light">
            Cape Town's Trusted Partner in Premium Property Management. We specialise in managing short-term and mid-term rental properties throughout Cape Town, from luxury villas on the Atlantic Seaboard to stylish City Bowl apartments and family homes in the Southern Suburbs.
          </p>
        </motion.div>
        
        {/* Enhanced CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <Link href="/quote">
            <Button size="lg" className="cta-button group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Get Started Today
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Button>
          </Link>
          
          <Link href="/contact">
            <Button size="lg" variant="outline" className="border-2 border-white/60 text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm bg-white/10 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-white/25 group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Contact Us
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </Button>
          </Link>
        </motion.div>
        
        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center items-center gap-8"
        >
          {[
            { text: "Trusted by 200+ Owners", icon: <Users className="h-5 w-5 text-white" /> },
            { text: "5-Star Rated Service", icon: <Award className="h-5 w-5 text-white" /> },
            { text: "Cape Town Specialists", icon: <Building className="h-5 w-5 text-white" /> },
            { text: "24/7 Support", icon: <Shield className="h-5 w-5 text-white" /> }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-300 group">
              <div className="group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Background Images with enhanced parallax */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/eaglesky-vO77w9cxzBsrCFQZlIwVeSYNQvoMvN.png"
          alt="Aether Nest Estates Hero - Cape Town Luxury Property"
          fill
          className="object-cover transition-all duration-2000 ease-out"
          priority
        />
        {/* Enhanced gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 via-indigo-700/60 to-purple-800/40"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Dynamic mesh gradient */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}

