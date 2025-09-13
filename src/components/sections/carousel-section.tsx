'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "Atlantic Seaboard",
    rating: 5,
    text: "Aether Nest Estates transformed our property into a thriving investment. Their attention to detail and local expertise is unmatched.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "City Bowl",
    rating: 5,
    text: "The dashboard gives me complete transparency. I can see every booking and earning in real-time. Highly recommended!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Emma Thompson",
    location: "Southern Suburbs",
    rating: 5,
    text: "Professional service from start to finish. Our property manager is always available and the returns are exceptional.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "David Williams",
    location: "Cape Town",
    rating: 5,
    text: "The team's local knowledge and market insights have maximized our rental income. Outstanding service!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  }
];

const properties = [
  {
    id: 1,
    title: "Luxury Villa - Camps Bay",
    location: "Atlantic Seaboard",
    price: "R2,500/night",
    rating: 4.9,
    reviews: 127,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Modern Apartment - City Bowl",
    location: "Cape Town CBD",
    price: "R1,200/night",
    rating: 4.8,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Family Home - Constantia",
    location: "Southern Suburbs",
    price: "R1,800/night",
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Beach House - Llandudno",
    location: "Atlantic Seaboard",
    price: "R3,200/night",
    rating: 5.0,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop"
  }
];

export default function CarouselSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentProperty, setCurrentProperty] = useState(0);

  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    const propertyTimer = setInterval(() => {
      setCurrentProperty((prev) => (prev + 1) % properties.length);
    }, 4000);

    return () => {
      clearInterval(testimonialTimer);
      clearInterval(propertyTimer);
    };
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextProperty = () => {
    setCurrentProperty((prev) => (prev + 1) % properties.length);
  };

  const prevProperty = () => {
    setCurrentProperty((prev) => (prev - 1 + properties.length) % properties.length);
  };

  return (
    <section className="w-full py-12 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Testimonials Carousel */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 animate-slide-up-slow">
              What Our Clients Say
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 animate-fade-in-up animate-stagger-1">
              Don't just take our word for it. Here's what property owners have to say about their experience with Aether Nest Estates.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-xl bg-white shadow-lg">
              <div className="flex transition-transform duration-500 ease-in-out">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={`w-full flex-shrink-0 p-8 md:p-12 ${
                      index === currentTestimonial ? 'block' : 'hidden'
                    }`}
                  >
                    <div className="text-center">
                      <div className="flex justify-center mb-6">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                      </div>
                      <div className="flex justify-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <blockquote className="text-lg md:text-xl text-gray-700 mb-6 italic">
                        "{testimonial.text}"
                      </blockquote>
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-gray-600">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Featured Properties Carousel */}
        <div>
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 animate-slide-up-slow">
              Featured Properties
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 animate-fade-in-up animate-stagger-1">
              Discover some of our premium managed properties across Cape Town.
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-xl">
              <div className="flex transition-transform duration-500 ease-in-out">
                {properties.map((property, index) => (
                  <div
                    key={property.id}
                    className={`w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-4 ${
                      index === currentProperty ? 'block' : 'hidden'
                    }`}
                  >
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="relative">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-white rounded-lg px-2 py-1 text-sm font-semibold text-gray-900">
                          {property.price}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-bold text-lg text-gray-900 mb-2">{property.title}</h3>
                        <p className="text-gray-600 mb-3">{property.location}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                            <span className="text-sm font-semibold">{property.rating}</span>
                            <span className="text-sm text-gray-600 ml-1">({property.reviews})</span>
                          </div>
                          <Link href="/for-owners">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              Learn More
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevProperty}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={nextProperty}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            <div className="flex justify-center mt-6 space-x-2">
              {properties.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProperty(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentProperty ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 
