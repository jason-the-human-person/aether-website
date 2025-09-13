'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PropertyShowcaseSection() {
  return (
    <section className="w-full py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 animate-slide-up-slow">
            Property Management Done Right
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 animate-fade-in-up animate-stagger-1">
            From luxury villas on the Atlantic Seaboard to stylish City Bowl apartments and family homes in the Southern Suburbs, we manage properties throughout Cape Town with precision and care.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-stagger-1 group">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-900">Luxury Villas</h3>
            <p className="text-gray-600 text-sm">
              Atlantic Seaboard properties with premium amenities and stunning ocean views.
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-stagger-2 group">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-900">City Bowl Apartments</h3>
            <p className="text-gray-600 text-sm">
              Stylish urban accommodations in the heart of Cape Town&apos;s vibrant city center.
            </p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-stagger-3 group">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-900">Family Homes</h3>
            <p className="text-gray-600 text-sm">
              Spacious Southern Suburbs properties perfect for families and extended stays.
            </p>
          </div>
        </div>
        
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="bg-blue-50 rounded-xl p-8 animate-fade-in-up animate-stagger-4">
            <h3 className="text-xl font-bold mb-4 text-gray-900">For Property Owners</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Up to 30% higher returns than traditional rentals
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Full oversight with total transparency
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Dedicated Cape Town-based property manager
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-8 animate-fade-in-up animate-stagger-5">
            <h3 className="text-xl font-bold mb-4 text-gray-900">For Guests</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Hotel-quality cleaning after every stay
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                24/7 local guest support
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Smart access controls and secure check-ins
              </li>
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-12 animate-fade-in-up animate-stagger-6">
          <Link href="/for-owners">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-base font-medium">
              Start Managing Your Property
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
} 
