'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Building, 
  Users, 
  Home, 
  ArrowRight,
  Mail,
  Lock,
  User,
  CheckCircle,
  TrendingUp,
  Shield,
  BarChart3,
  DollarSign,
  Eye,
  Clock
} from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function LoginPage() {
  const [selectedPortal, setSelectedPortal] = useState<string>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const portals = [
    {
      id: 'admin',
      title: 'Manager Portal',
      description: 'Property management operations and financial tools',
      icon: Building,
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      url: 'https://aethernest-admin.vercel.app/auth/signin',
      features: ['Financial Management', 'Maintenance Tracking', 'Tenant Management', 'Property Analytics']
    },
    {
      id: 'owner',
      title: 'Owner Portal',
      description: 'Investment oversight and portfolio analytics',
      icon: Users,
      color: 'bg-green-600',
      hoverColor: 'hover:bg-green-700',
      url: 'https://aethernest-owner.vercel.app/auth/signin',
      features: ['Portfolio Analytics', 'Financial Reports', 'Investment Insights', 'Performance Tracking']
    },
    {
      id: 'tenant',
      title: 'Tenant Portal',
      description: 'Resident services and community features',
      icon: Home,
      color: 'bg-purple-600',
      hoverColor: 'hover:bg-purple-700',
      url: 'https://aethernest-tenant.vercel.app/auth/signin',
      features: ['Payment Management', 'Maintenance Requests', 'Community Board', 'Amenity Booking']
    }
  ];

  const handlePortalAccess = (portalUrl: string) => {
    window.open(portalUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Access Your Portal
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Choose your portal to access your personalized dashboard and management tools.
              </p>
            </div>

            {/* Portal Selection */}
            <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
              {portals.map((portal) => {
                const IconComponent = portal.icon;
                return (
                  <Card key={portal.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <CardHeader className="text-center">
                      <div className={`w-16 h-16 ${portal.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{portal.title}</CardTitle>
                      <CardDescription className="text-gray-600">
                        {portal.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 mb-6">
                        {portal.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button 
                        className={`w-full ${portal.color} ${portal.hoverColor} text-white`}
                        onClick={() => handlePortalAccess(portal.url)}
                      >
                        Access {portal.title}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Quick Access for Existing Users */}
            <div className="mt-16 max-w-md mx-auto">
              <Card className="border-0 shadow-lg">
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">Quick Login</CardTitle>
                  <CardDescription>
                    Already know which portal you need? Enter your credentials below.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="grid gap-2">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => handlePortalAccess('https://aethernest-admin.vercel.app/auth/signin')}
                    >
                      Manager Login
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-green-600 text-green-600 hover:bg-green-50"
                      onClick={() => handlePortalAccess('https://aethernest-owner.vercel.app/auth/signin')}
                    >
                      Owner Login
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-purple-600 text-purple-600 hover:bg-purple-50"
                      onClick={() => handlePortalAccess('https://aethernest-tenant.vercel.app/auth/signin')}
                    >
                      Tenant Login
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Help Section */}
        <section className="w-full py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
              Need Help Getting Started?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Our team is here to help you get the most out of your AetherNest experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Contact Support
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="ghost">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
