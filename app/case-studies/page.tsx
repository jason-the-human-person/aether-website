import { Metadata } from 'next';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, Users, MapPin, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Success Stories - Real Results from Our Property Management | Aether Nest Estates',
  description: 'See how we\'ve helped 150+ property owners maximize their returns. Real case studies showing 30% income increases and 98.7% occupancy rates.',
  keywords: 'property management success stories, rental income case studies, Cape Town property management results',
};

const caseStudies = [
  {
    id: 1,
    title: "Sea Point Apartment: 35% Income Increase in 6 Months",
    property: "2-bedroom apartment, Sea Point",
    owner: "Sarah Mitchell",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
    challenge: "Low occupancy rates and inconsistent rental income due to poor tenant screening and outdated pricing strategy.",
    solution: "Implemented our 10-point tenant screening process and dynamic pricing algorithm based on local market data.",
    results: {
      incomeIncrease: "35%",
      occupancyRate: "98%",
      timeToRent: "3 days",
      tenantSatisfaction: "100%"
    },
    quote: "Aether Nest Estates transformed my property investment completely. They increased my rental income by 35% in just 6 months while I literally did nothing. The peace of mind is priceless.",
    duration: "6 months"
  },
  {
    id: 2,
    title: "Camps Bay Villa: R45,000 Monthly Income Achieved",
    property: "3-bedroom villa, Camps Bay",
    owner: "David Chen",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
    challenge: "International investor struggling with remote property management and local market knowledge.",
    solution: "Complete hands-off management with 24/7 local support, premium positioning, and luxury guest experience.",
    results: {
      incomeIncrease: "42%",
      occupancyRate: "95%",
      timeToRent: "5 days",
      tenantSatisfaction: "98%"
    },
    quote: "Living in London, I was worried about managing my Cape Town property. Aether Nest Estates handles everything perfectly. I get detailed reports monthly and my property has never been more profitable.",
    duration: "12 months"
  },
  {
    id: 3,
    title: "Southern Suburbs Family Home: Zero Tenant Problems",
    property: "4-bedroom family home, Southern Suburbs",
    owner: "Jennifer Williams",
    image: "https://images.unsplash.com/photo-1581578731548-c6a0c3f2f4c4?w=600&h=400&fit=crop",
    challenge: "Previous tenants caused damage and late payments, leading to stress and financial loss.",
    solution: "Rigorous tenant screening, regular property inspections, and proactive maintenance program.",
    results: {
      incomeIncrease: "28%",
      occupancyRate: "100%",
      timeToRent: "2 days",
      tenantSatisfaction: "100%"
    },
    quote: "After years of dealing with difficult tenants and maintenance issues, I finally found Aether Nest Estates. They screen tenants so well that I've had zero problems. My property is now a true passive income source.",
    duration: "24 months"
  }
];

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Real Results from{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Real Property Owners
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8">
              See how we've helped 150+ property owners maximize their returns with our proven management system.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">150+</div>
                <div className="text-white/70 text-sm">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">30%</div>
                <div className="text-white/70 text-sm">Average Increase</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">98.7%</div>
                <div className="text-white/70 text-sm">Occupancy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">R18M</div>
                <div className="text-white/70 text-sm">Properties Managed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories That Speak for Themselves
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every property owner has unique challenges. Here's how we've solved them and delivered exceptional results.
            </p>
          </div>

          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <Card key={study.id} className="overflow-hidden shadow-xl border-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto">
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-600 text-white">Success Story</Badge>
                    </div>
                  </div>
                  
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-1" />
                        {study.property}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {study.duration}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                      {study.title}
                    </h3>
                    
                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">The Challenge:</h4>
                        <p className="text-gray-600">{study.challenge}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Our Solution:</h4>
                        <p className="text-gray-600">{study.solution}</p>
                      </div>
                    </div>
                    
                    {/* Results */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-green-600">{study.results.incomeIncrease}</div>
                        <div className="text-sm text-gray-600">Income Increase</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-blue-600">{study.results.occupancyRate}</div>
                        <div className="text-sm text-gray-600">Occupancy Rate</div>
                      </div>
                    </div>
                    
                    {/* Quote */}
                    <blockquote className="bg-gray-50 rounded-lg p-6 mb-6">
                      <p className="text-gray-700 italic mb-2">"{study.quote}"</p>
                      <cite className="text-sm font-semibold text-gray-900">— {study.owner}</cite>
                    </blockquote>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Get your free rental appraisal and discover what your property could earn with our proven management system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/rental-appraisal">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Get Your Free Appraisal
                <ArrowRight className="ml-2 w-5 h-5 inline" />
              </button>
            </a>
            <a href="/contact">
              <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300">
                Schedule Consultation
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

