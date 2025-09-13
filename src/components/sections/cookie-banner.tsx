'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [showCustomize, setShowCustomize] = useState(false);

  // Load consent state on mount
  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie-consent');
      if (consent === 'accepted' || consent === 'rejected' || consent === 'customized') {
        setIsVisible(false);
      }
    } catch (_) {
      // ignore access errors (e.g., blocked storage)
    }
  }, []);

  const dismissWith = (value: 'accepted' | 'rejected' | 'customized') => {
    try {
      localStorage.setItem('cookie-consent', value);
    } catch (_) {
      // ignore storage errors
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-100 border-t border-gray-200 p-2 z-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-bold text-gray-900">We value your privacy</span>
            </div>
            <p className="text-sm text-gray-600">
              We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking &apos;Accept All&apos;, you consent to our use of cookies.
            </p>
          </div>
          
          <div className="flex flex-row gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCustomize(!showCustomize)}
              className="border-amber-600 text-amber-600 hover:bg-amber-50 transition-colors duration-300"
            >
              Customize
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => dismissWith('rejected')}
              className="border-amber-600 text-amber-600 hover:bg-amber-50 transition-colors duration-300"
            >
              Reject All
            </Button>
            <Button
              size="sm"
              onClick={() => dismissWith('accepted')}
              className="warm-cta-button"
            >
              Accept All
            </Button>
          </div>
        </div>
        
        {showCustomize && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Cookie Preferences</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Essential Cookies</p>
                  <p className="text-sm text-gray-600">Required for the website to function properly</p>
                </div>
                <input type="checkbox" defaultChecked disabled className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Analytics Cookies</p>
                  <p className="text-sm text-gray-600">Help us understand how visitors interact with our website</p>
                </div>
                <input type="checkbox" className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Marketing Cookies</p>
                  <p className="text-sm text-gray-600">Used to deliver personalized advertisements</p>
                </div>
                <input type="checkbox" className="rounded" />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCustomize(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() => dismissWith('customized')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Save Preferences
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

