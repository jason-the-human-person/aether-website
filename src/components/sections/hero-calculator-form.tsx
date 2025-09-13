'use client';

import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';

interface PropertyData {
  propertyType: string;
  location: string;
  bedrooms: string;
}

const locationMultipliers = {
  'Atlantic Seaboard': 1.4,
  'Camps Bay': 1.5,
  'Sea Point': 1.3,
  'City Bowl': 1.2,
  'Southern Suburbs': 1.0,
  'Northern Suburbs': 0.9,
};

const propertyTypeBaseRates = {
  'Apartment': 15000,
  'House': 18000,
  'Townhouse': 16000,
  'Villa': 25000,
  'Studio': 8000,
};

export default function HeroCalculatorForm() {
  const [propertyData, setPropertyData] = useState<PropertyData>({
    propertyType: '',
    location: '',
    bedrooms: ''
  });
  const [estimate, setEstimate] = useState<{min: number, max: number} | null>(null);
  const [showEstimate, setShowEstimate] = useState(false);

  const calculateEstimate = () => {
    if (!propertyData.propertyType || !propertyData.location || !propertyData.bedrooms) {
      return;
    }

    const baseRate = propertyTypeBaseRates[propertyData.propertyType as keyof typeof propertyTypeBaseRates] || 15000;
    const locationMultiplier = locationMultipliers[propertyData.location as keyof typeof locationMultipliers] || 1.0;
    const bedroomCount = parseInt(propertyData.bedrooms);
    
    // Calculate base rental
    let baseRental = baseRate * locationMultiplier;
    
    // Adjust for bedrooms
    baseRental *= (1 + (bedroomCount - 1) * 0.2);
    
    // Calculate range
    const minRental = Math.round(baseRental * 0.85);
    const maxRental = Math.round(baseRental * 1.15);
    
    setEstimate({ min: minRental, max: maxRental });
    setShowEstimate(true);
  };

  const handleInputChange = (field: keyof PropertyData, value: string) => {
    setPropertyData(prev => ({ ...prev, [field]: value }));
    setShowEstimate(false);
  };

  const isFormComplete = propertyData.propertyType && propertyData.location && propertyData.bedrooms;

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Get Your Free Rental Appraisal</h3>
        <p className="text-gray-600">Discover what your property could earn with our management</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
          <select 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={propertyData.propertyType}
            onChange={(e) => handleInputChange('propertyType', e.target.value)}
          >
            <option value="">Select property type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Villa">Villa</option>
            <option value="Studio">Studio</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <select 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={propertyData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
          >
            <option value="">Select location</option>
            <option value="Atlantic Seaboard">Atlantic Seaboard</option>
            <option value="Camps Bay">Camps Bay</option>
            <option value="Sea Point">Sea Point</option>
            <option value="City Bowl">City Bowl</option>
            <option value="Southern Suburbs">Southern Suburbs</option>
            <option value="Northern Suburbs">Northern Suburbs</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
          <select 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={propertyData.bedrooms}
            onChange={(e) => handleInputChange('bedrooms', e.target.value)}
          >
            <option value="">Select bedrooms</option>
            <option value="1">1 Bedroom</option>
            <option value="2">2 Bedrooms</option>
            <option value="3">3 Bedrooms</option>
            <option value="4">4+ Bedrooms</option>
          </select>
        </div>
        
        <button 
          className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform ${
            isFormComplete 
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:scale-105 shadow-lg hover:shadow-xl' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          onClick={calculateEstimate}
          disabled={!isFormComplete}
        >
          Calculate My Potential Income
        </button>
        
        {showEstimate && estimate && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center animate-fade-in">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-lg font-semibold text-green-800">Estimated Monthly Income</div>
            <div className="text-2xl font-bold text-green-900">
              R{estimate.min.toLocaleString()} - R{estimate.max.toLocaleString()}
            </div>
            <div className="text-sm text-green-600">Based on current market data</div>
            
            <div className="mt-4 pt-4 border-t border-green-200">
              <a 
                href="/rental-appraisal" 
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Get Detailed Report →
              </a>
            </div>
          </div>
        )}
        
        {!showEstimate && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-lg font-semibold text-blue-800">Ready to Calculate?</div>
            <div className="text-sm text-blue-600">Fill in your property details above</div>
          </div>
        )}
      </div>
    </div>
  );
}
