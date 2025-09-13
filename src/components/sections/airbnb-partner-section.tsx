'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function AirbnbPartnerSection() {
  return (
    <section className="w-full py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 animate-slide-up-slow">
            We Partner With
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 animate-fade-in-up animate-stagger-1">
            Our marketing team creates standout listings with high-resolution photography and drone shots, compelling descriptions tailored to Cape Town&apos;s market, and placement on leading platforms.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center animate-fade-in-up animate-stagger-2">
          <div className="text-center group">
            <div className="w-56 h-56 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Image
                src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/airbnb-2af2riMHez0qytb1QkSnin6x9TLAe3.png"
                alt="Airbnb"
                width={224}
                height={224}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-gray-600">Premium Partner</p>
          </div>
          
          <div className="text-center group">
            <div className="w-56 h-56 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Image
                src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/Booking-NUYmkB18ZYtcYidG04WPQ6nguNzFRW.png"
                alt="Booking.com"
                width={224}
                height={224}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-gray-600">Global Reach</p>
          </div>
          
          <div className="text-center group">
            <div className="w-56 h-56 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Image
                src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/Expedia-DT6AOlFpFcpAfITDYDdk2DOWe3sBGs.png"
                alt="Expedia"
                width={224}
                height={224}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-gray-600">Travel Network</p>
          </div>
          
          <div className="text-center group">
            <div className="w-56 h-56 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Image
                src="https://sok9nlfin9eowho5.public.blob.vercel-storage.com/travelstart-P0DVjHS2QsUpA3qSpW1mcbayoWKJ7I.jpg"
                alt="Travelstart"
                width={224}
                height={224}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-sm text-gray-600">Local Expertise</p>
          </div>
        </div>
        
        <div className="text-center mt-12 animate-fade-in-up animate-stagger-3">
          <Link href="/for-owners">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-base font-medium">
              Partner With Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
} 
