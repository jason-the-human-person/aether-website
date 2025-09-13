'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, 
  TrendingUp, 
  MapPin, 
  Home, 
  Bed, 
  Bath, 
  Car,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail
} from 'lucide-react';

interface PropertyDetails {
  propertyType: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  size: number;
  furnished: boolean;
  pool: boolean;
  seaView: boolean;
  garden: boolean;
}

interface RentalEstimate {
  minRental: number;
  maxRental: number;
  averageRental: number;
  occupancyRate: number;
  monthlyIncome: number;
  annualIncome: number;
  managementFee: number;
  netIncome: number;
  confidence: 'high' | 'medium' | 'low';
}

const locationMultipliers = {
  'Atlantic Seaboard': 1.4,
  'Camps Bay': 1.5,
  'Sea Point': 1.3,
  'City Bowl': 1.2,
  'Southern Suburbs': 1.0,
  'Northern Suburbs': 0.9,
  'West Coast': 0.8,
  'Other': 0.7
};

const propertyTypeBaseRates = {
  'Apartment': 15000,
  'House': 18000,
  'Townhouse': 16000,
  'Villa': 25000,
  'Penthouse': 35000,
  'Studio': 8000
};

export default function RentalAppraisalCalculator() {
  const [step, setStep] = useState(1);
  const [propertyDetails, setPropertyDetails] = useState<PropertyDetails>({
    propertyType: '',
    location: '',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    size: 0,
    furnished: false,
    pool: false,
    seaView: false,
    garden: false
  });
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: '',
    propertyAddress: ''
  });
  const [estimate, setEstimate] = useState<RentalEstimate | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateRentalEstimate = (details: PropertyDetails): RentalEstimate => {
    const baseRate = propertyTypeBaseRates[details.propertyType as keyof typeof propertyTypeBaseRates] || 15000;
    const locationMultiplier = locationMultipliers[details.location as keyof typeof locationMultipliers] || 1.0;
    
    // Calculate base rental
    let baseRental = baseRate * locationMultiplier;
    
    // Adjust for bedrooms
    baseRental *= (1 + (details.bedrooms - 1) * 0.2);
    
    // Adjust for size (per square meter)
    const sizeAdjustment = Math.max(0.8, Math.min(1.5, details.size / 100));
    baseRental *= sizeAdjustment;
    
    // Premium features
    let premiumMultiplier = 1.0;
    if (details.furnished) premiumMultiplier += 0.3;
    if (details.pool) premiumMultiplier += 0.2;
    if (details.seaView) premiumMultiplier += 0.4;
    if (details.garden) premiumMultiplier += 0.1;
    
    baseRental *= premiumMultiplier;
    
    // Calculate range
    const minRental = Math.round(baseRental * 0.85);
    const maxRental = Math.round(baseRental * 1.15);
    const averageRental = Math.round((minRental + maxRental) / 2);
    
    // Calculate income projections
    const occupancyRate = details.location === 'Atlantic Seaboard' || details.location === 'Camps Bay' ? 0.95 : 0.90;
    const monthlyIncome = Math.round(averageRental * occupancyRate);
    const annualIncome = monthlyIncome * 12;
    const managementFee = Math.round(annualIncome * 0.12); // 12% management fee
    const netIncome = annualIncome - managementFee;
    
    // Determine confidence level
    let confidence: 'high' | 'medium' | 'low' = 'medium';
    if (details.location && details.propertyType && details.bedrooms > 0) {
      confidence = 'high';
    } else if (details.location || details.propertyType) {
      confidence = 'medium';
    } else {
      confidence = 'low';
    }
    
    return {
      minRental,
      maxRental,
      averageRental,
      occupancyRate: Math.round(occupancyRate * 100),
      monthlyIncome,
      annualIncome,
      managementFee,
      netIncome,
      confidence
    };
  };

  const handleCalculate = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const result = calculateRentalEstimate(propertyDetails);
      setEstimate(result);
      setIsCalculating(false);
      setStep(3);
    }, 2000);
  };

  const handleSubmit = () => {
    // Here you would typically send the data to your backend
    console.log('Property Details:', propertyDetails);
    console.log('Contact Info:', contactInfo);
    console.log('Estimate:', estimate);
    // Redirect to thank you page or show success message
  };

  const isStep1Complete = propertyDetails.propertyType && propertyDetails.location && propertyDetails.bedrooms > 0;
  const isStep2Complete = contactInfo.name && contactInfo.email && contactInfo.phone;

  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Get Your Free{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Rental Appraisal
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover exactly what your Cape Town property could earn with our professional management. 
            Get a detailed estimate in under 2 minutes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  {step > 1 ? <CheckCircle className="w-5 h-5" /> : '1'}
                </div>
                <span className="font-medium">Property Details</span>
              </div>
              <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  {step > 2 ? <CheckCircle className="w-5 h-5" /> : '2'}
                </div>
                <span className="font-medium">Contact Info</span>
              </div>
              <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  3
                </div>
                <span className="font-medium">Your Estimate</span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step 1: Property Details */}
          {step === 1 && (
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Tell us about your property</CardTitle>
                <CardDescription className="text-center text-lg">
                  Help us understand your property to provide the most accurate estimate
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="propertyType">Property Type *</Label>
                    <Select value={propertyDetails.propertyType} onValueChange={(value) => 
                      setPropertyDetails(prev => ({ ...prev, propertyType: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select property type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Apartment">Apartment</SelectItem>
                        <SelectItem value="House">House</SelectItem>
                        <SelectItem value="Townhouse">Townhouse</SelectItem>
                        <SelectItem value="Villa">Villa</SelectItem>
                        <SelectItem value="Penthouse">Penthouse</SelectItem>
                        <SelectItem value="Studio">Studio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Select value={propertyDetails.location} onValueChange={(value) => 
                      setPropertyDetails(prev => ({ ...prev, location: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Atlantic Seaboard">Atlantic Seaboard</SelectItem>
                        <SelectItem value="Camps Bay">Camps Bay</SelectItem>
                        <SelectItem value="Sea Point">Sea Point</SelectItem>
                        <SelectItem value="City Bowl">City Bowl</SelectItem>
                        <SelectItem value="Southern Suburbs">Southern Suburbs</SelectItem>
                        <SelectItem value="Northern Suburbs">Northern Suburbs</SelectItem>
                        <SelectItem value="West Coast">West Coast</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bedrooms">Number of Bedrooms *</Label>
                    <Select value={propertyDetails.bedrooms.toString()} onValueChange={(value) => 
                      setPropertyDetails(prev => ({ ...prev, bedrooms: parseInt(value) }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select bedrooms" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Bedroom</SelectItem>
                        <SelectItem value="2">2 Bedrooms</SelectItem>
                        <SelectItem value="3">3 Bedrooms</SelectItem>
                        <SelectItem value="4">4 Bedrooms</SelectItem>
                        <SelectItem value="5">5+ Bedrooms</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bathrooms">Number of Bathrooms</Label>
                    <Select value={propertyDetails.bathrooms.toString()} onValueChange={(value) => 
                      setPropertyDetails(prev => ({ ...prev, bathrooms: parseInt(value) }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select bathrooms" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Bathroom</SelectItem>
                        <SelectItem value="2">2 Bathrooms</SelectItem>
                        <SelectItem value="3">3 Bathrooms</SelectItem>
                        <SelectItem value="4">4+ Bathrooms</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="size">Property Size (m²)</Label>
                    <Input
                      id="size"
                      type="number"
                      placeholder="e.g., 120"
                      value={propertyDetails.size || ''}
                      onChange={(e) => setPropertyDetails(prev => ({ ...prev, size: parseInt(e.target.value) || 0 }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="parking">Parking Spaces</Label>
                    <Select value={propertyDetails.parking.toString()} onValueChange={(value) => 
                      setPropertyDetails(prev => ({ ...prev, parking: parseInt(value) }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select parking" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No Parking</SelectItem>
                        <SelectItem value="1">1 Space</SelectItem>
                        <SelectItem value="2">2 Spaces</SelectItem>
                        <SelectItem value="3">3+ Spaces</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Premium Features */}
                <div className="space-y-4">
                  <Label className="text-lg font-semibold">Premium Features</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={propertyDetails.furnished}
                        onChange={(e) => setPropertyDetails(prev => ({ ...prev, furnished: e.target.checked }))}
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">Furnished</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={propertyDetails.pool}
                        onChange={(e) => setPropertyDetails(prev => ({ ...prev, pool: e.target.checked }))}
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">Pool</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={propertyDetails.seaView}
                        onChange={(e) => setPropertyDetails(prev => ({ ...prev, seaView: e.target.checked }))}
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">Sea View</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={propertyDetails.garden}
                        onChange={(e) => setPropertyDetails(prev => ({ ...prev, garden: e.target.checked }))}
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <span className="text-sm">Garden</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={handleCalculate}
                    disabled={!isStep1Complete}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-3 text-lg font-semibold rounded-full"
                  >
                    Calculate My Estimate
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Contact Information */}
          {step === 2 && (
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Get Your Detailed Report</CardTitle>
                <CardDescription className="text-center text-lg">
                  We'll send you a comprehensive rental appraisal report with market insights
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={contactInfo.name}
                      onChange={(e) => setContactInfo(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="propertyAddress">Property Address</Label>
                    <Input
                      id="propertyAddress"
                      placeholder="Enter property address (optional)"
                      value={contactInfo.propertyAddress}
                      onChange={(e) => setContactInfo(prev => ({ ...prev, propertyAddress: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">What you'll receive:</h4>
                  <ul className="space-y-1 text-blue-800 text-sm">
                    <li>• Detailed rental income projections</li>
                    <li>• Market analysis for your area</li>
                    <li>• Comparison with similar properties</li>
                    <li>• Management fee breakdown</li>
                    <li>• ROI calculations and insights</li>
                  </ul>
                </div>

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="px-8 py-3"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!isStep2Complete}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-3 text-lg font-semibold rounded-full"
                  >
                    Get My Report
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Results */}
          {step === 3 && estimate && (
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center text-green-600">
                  Your Rental Appraisal Results
                </CardTitle>
                <CardDescription className="text-center text-lg">
                  Based on current market data and your property details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Main Results */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                    <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <h3 className="text-2xl font-bold text-gray-900">R{estimate.averageRental.toLocaleString()}</h3>
                    <p className="text-gray-600">Monthly Rental Range</p>
                    <p className="text-sm text-gray-500">R{estimate.minRental.toLocaleString()} - R{estimate.maxRental.toLocaleString()}</p>
                  </div>

                  <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <Home className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <h3 className="text-2xl font-bold text-gray-900">{estimate.occupancyRate}%</h3>
                    <p className="text-gray-600">Expected Occupancy</p>
                    <p className="text-sm text-gray-500">Based on location & type</p>
                  </div>

                  <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                    <Calculator className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                    <h3 className="text-2xl font-bold text-gray-900">R{estimate.netIncome.toLocaleString()}</h3>
                    <p className="text-gray-600">Annual Net Income</p>
                    <p className="text-sm text-gray-500">After management fees</p>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-4">Income Breakdown</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Rental Income</span>
                      <span className="font-semibold">R{estimate.monthlyIncome.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Annual Gross Income</span>
                      <span className="font-semibold">R{estimate.annualIncome.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Management Fee (12%)</span>
                      <span className="text-red-600">-R{estimate.managementFee.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold">
                      <span>Your Net Annual Income</span>
                      <span className="text-green-600">R{estimate.netIncome.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Confidence Level */}
                <div className="text-center">
                  <Badge 
                    variant={estimate.confidence === 'high' ? 'default' : estimate.confidence === 'medium' ? 'secondary' : 'destructive'}
                    className="text-lg px-4 py-2"
                  >
                    {estimate.confidence === 'high' ? 'High Confidence Estimate' : 
                     estimate.confidence === 'medium' ? 'Medium Confidence Estimate' : 
                     'Low Confidence - More Details Needed'}
                  </Badge>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-full"
                  >
                    Get Full Report & Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="px-8 py-4 text-lg font-semibold rounded-full"
                  >
                    Start Over
                  </Button>
                </div>

                {/* Contact Info */}
                <div className="text-center text-sm text-gray-600">
                  <p>Questions about your estimate? Contact us directly:</p>
                  <div className="flex justify-center space-x-6 mt-2">
                    <a href="tel:+27214184035" className="flex items-center space-x-1 text-blue-600 hover:text-blue-700">
                      <Phone className="w-4 h-4" />
                      <span>+27 21 418 4035</span>
                    </a>
                    <a href="mailto:info@aethernest.co.za" className="flex items-center space-x-1 text-blue-600 hover:text-blue-700">
                      <Mail className="w-4 h-4" />
                      <span>info@aethernest.co.za</span>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}

