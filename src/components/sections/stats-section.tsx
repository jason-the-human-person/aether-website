'use client';

import React from 'react';
import { ScrollAnimation, Counter, TextReveal } from '@/components/scroll-animations';

const stats = [
  {
    number: 150,
    suffix: '+',
    label: 'Properties Managed',
    description: 'Luxury properties across Cape Town',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    number: 98,
    suffix: '%',
    label: 'Guest Satisfaction',
    description: 'Average rating from our guests',
    color: 'from-green-500 to-emerald-600'
  },
  {
    number: 5,
    suffix: '★',
    label: 'Average Rating',
    description: 'Consistently excellent service',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    number: 24,
    suffix: '/7',
    label: 'Support Available',
    description: 'Round-the-clock assistance',
    color: 'from-purple-500 to-pink-600'
  }
];

export default function StatsSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl floating-element" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl floating-element-delayed" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <ScrollAnimation animation="revealUp" className="text-center mb-16">
          <TextReveal direction="up" delay={200}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-white">
              Trusted by Property Owners
            </h2>
          </TextReveal>
          <TextReveal direction="up" delay={400}>
            <p className="max-w-3xl mx-auto text-lg text-blue-100 leading-relaxed">
              Our track record speaks for itself. We've built a reputation for excellence in property management across Cape Town's most prestigious locations.
            </p>
          </TextReveal>
        </ScrollAnimation>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <ScrollAnimation 
              key={stat.label} 
              animation="revealScale" 
              delay={index * 200}
              className="text-center group"
            >
              <div className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-blue-500/20">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="mb-4">
                    <Counter
                      end={stat.number}
                      suffix={stat.suffix}
                      className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                    />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">
                    {stat.label}
                  </h3>
                  
                  <p className="text-sm text-blue-200/80 leading-relaxed">
                    {stat.description}
                  </p>
                </div>

                {/* Decorative element */}
                <div className={`absolute top-4 right-4 w-8 h-8 bg-gradient-to-br ${stat.color} rounded-full opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500`} />
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Call to action */}
        <ScrollAnimation animation="revealUp" delay={1000} className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-500 group cursor-pointer">
            <span className="text-white font-medium group-hover:text-blue-200 transition-colors duration-300">
              Join Our Growing Community
            </span>
            <svg className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}

