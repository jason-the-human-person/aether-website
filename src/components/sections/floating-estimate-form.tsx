'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Calculator, 
  X, 
  ArrowRight, 
  MapPin, 
  Mail, 
  Home 
} from 'lucide-react';

export default function FloatingEstimateForm() {
  const [isExpanded, setIsExpanded] = useState(true); // Start expanded
  const [formData, setFormData] = useState({
    address: 'Cape Town, South Africa', // Pre-filled location
    email: '',
    propertyType: '',
    bedrooms: '1'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    // Redirect to contact form page
    window.location.href = '/contact';
  };

  // Calculate estimated monthly income in Rand (placeholder calculation)
  const estimatedIncome = formData.bedrooms === '1' ? 'R 45,000' : 
                         formData.bedrooms === '2' ? 'R 72,000' : 
                         formData.bedrooms === '3' ? 'R 98,000' : 'R 125,000';

  return (
    <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-50">
      {!isExpanded ? (
        <Button
          onClick={() => setIsExpanded(true)}
          className="warm-cta-button rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-105 active:scale-95"
          size="lg"
        >
          <Calculator className="h-6 w-6 mr-2 transition-transform duration-200 group-hover:rotate-12" />
          <span className="font-semibold">Get Estimate</span>
          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
        </Button>
      ) : (
        <Card className="w-96 shadow-2xl border-0 bg-white/95 backdrop-blur-sm animate-in slide-in-from-right-5 duration-300">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-primary flex items-center">
                <Calculator className="h-5 w-5 mr-2 animate-pulse" />
                Get Your Estimate
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(false)}
                className="h-8 w-8 p-0 hover:bg-gray-100 transition-colors duration-200 hover:scale-110 active:scale-95"
              >
                <X className="h-4 w-4 transition-transform duration-200 hover:rotate-90" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-2 animate-in fade-in-0 duration-500 delay-200">
              Find out what your property could earn with Aether Nest Estate&apos;s
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2 animate-in slide-in-from-bottom-2 duration-300 delay-100">
                <Label htmlFor="address" className="text-sm font-medium flex items-center">
                  <MapPin className="h-4 w-4 mr-2 transition-transform duration-200 hover:scale-110" />
                  Property Address
                </Label>
                <Input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="Enter your property address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="h-12 transition-all duration-200 focus:scale-[1.02] focus:shadow-md"
                />
              </div>
              
              <div className="space-y-2 animate-in slide-in-from-bottom-2 duration-300 delay-200">
                <Label htmlFor="email" className="text-sm font-medium flex items-center">
                  <Mail className="h-4 w-4 mr-2 transition-transform duration-200 hover:scale-110" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="h-12 transition-all duration-200 focus:scale-[1.02] focus:shadow-md"
                />
              </div>
              
              <div className="space-y-2 animate-in slide-in-from-bottom-2 duration-300 delay-300">
                <Label htmlFor="propertyType" className="text-sm font-medium flex items-center">
                  <Home className="h-4 w-4 mr-2 transition-transform duration-200 hover:scale-110" />
                  Property Type
                </Label>
                <select
                  id="propertyType"
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  className="w-full h-12 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 focus:scale-[1.02] focus:shadow-md"
                  required
                >
                  <option value="">Select property type</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
              
              <div className="space-y-2 animate-in slide-in-from-bottom-2 duration-300 delay-400">
                <Label htmlFor="bedrooms" className="text-sm font-medium">
                  Number of Bedrooms
                </Label>
                <select
                  id="bedrooms"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  className="w-full h-12 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 focus:scale-[1.02] focus:shadow-md"
                  required
                >
                  <option value="1">1 Bedroom</option>
                  <option value="2">2 Bedrooms</option>
                  <option value="3">3 Bedrooms</option>
                  <option value="4+">4+ Bedrooms</option>
                </select>
              </div>
              
              {/* Estimated Income Display */}
              <div className="bg-primary/10 rounded-lg p-4 text-center animate-in slide-in-from-bottom-2 duration-300 delay-500 hover:scale-[1.02] transition-transform duration-200">
                <p className="text-sm text-muted-foreground mb-1">Estimated Monthly Income</p>
                <p className="text-3xl font-bold text-primary animate-pulse">{estimatedIncome}</p>
                <p className="text-xs text-muted-foreground mt-1">Based on similar properties in your area</p>
              </div>
              
              <Button
                type="submit"
                className="w-full warm-cta-button font-semibold py-3 h-12 text-base transition-all duration-200 hover:scale-[1.02] active:scale-98 hover:shadow-lg animate-in slide-in-from-bottom-2 duration-300 delay-600"
              >
                Get Free Estimate
                <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
              
              <p className="text-xs text-gray-500 text-center animate-in fade-in-0 duration-500 delay-700">
                By submitting this form, I accept Aether Nest Estate&apos;s privacy policy
              </p>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 
