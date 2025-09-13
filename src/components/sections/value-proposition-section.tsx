'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ValuePropositionSection() {
  return (
    <section className="w-full py-12 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 animate-slide-up-slow">
            What Sets Us Apart
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 animate-fade-in-up animate-stagger-1">
            Our unwavering attention to detail, commitment to clear communication, and a culture of transparency guide every interaction and decision, ensuring exceptional results for both owners and guests.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-stagger-1 group">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Attention to Detail</h3>
            <p className="text-gray-600">
              In every space and service, we ensure nothing is overlooked. From property presentation to guest experience, we maintain the highest standards.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-stagger-2 group">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Clear Communication</h3>
            <p className="text-gray-600">
              With guests and owners alike, we maintain open, honest, and timely communication. You're never left wondering about your property's status.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-stagger-3 group">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Transparency</h3>
            <p className="text-gray-600">
              In all reporting and decisions, we believe in complete transparency. You have full visibility into every aspect of your property's management.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-12 animate-fade-in-up animate-stagger-4">
          <Link href="/services">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-base font-medium">
              Learn More About Our Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
} 
