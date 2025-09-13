'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import ScrollReveal from '@/components/scroll-reveal';
import { 
  Shield, 
  TrendingUp, 
  Clock, 
  Users, 
  FileText, 
  Phone,
  AlertTriangle,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    problem: "Tired of late-night tenant calls?",
    agitate: "Every un-screened tenant is a risk to your investment. Every day your property sits vacant costs you money.",
    solution: "Our 24/7 management and rigorous 10-point screening process ensure your peace of mind and consistent cash flow.",
    icon: Shield,
    title: "Securing High-Quality, Vetted Tenants",
    features: [
      "10-point comprehensive tenant screening",
      "Background and credit checks",
      "Employment verification",
      "Previous landlord references"
    ],
    benefit: "98.7% occupancy rate with quality tenants"
  },
  {
    problem: "Struggling with maintenance headaches?",
    agitate: "Unexpected repairs drain your profits. Poor maintenance reduces property value and tenant satisfaction.",
    solution: "Our proactive maintenance program and trusted contractor network keep your property in top condition.",
    icon: Clock,
    title: "Proactive Maintenance & Repairs",
    features: [
      "24/7 emergency response team",
      "Preventive maintenance schedules",
      "Trusted contractor network",
      "R18M damage protection coverage"
    ],
    benefit: "30% reduction in maintenance costs"
  },
  {
    problem: "Worried about legal compliance?",
    agitate: "Tenancy laws change constantly. One mistake could cost you thousands in legal fees and penalties.",
    solution: "We handle all legal compliance, from lease agreements to SARS requirements, keeping you protected.",
    icon: FileText,
    title: "Complete Legal Compliance",
    features: [
      "Up-to-date lease agreements",
      "SARS compliance and reporting",
      "Zoning law adherence",
      "Tourism regulation compliance"
    ],
    benefit: "Zero legal issues in 5+ years"
  },
  {
    problem: "Losing money on poor pricing?",
    agitate: "Underpricing leaves money on the table. Overpricing leads to vacancies and lost income.",
    solution: "Our dynamic pricing strategy maximizes your returns using real-time market data and demand patterns.",
    icon: TrendingUp,
    title: "Dynamic Revenue Optimization",
    features: [
      "Real-time market analysis",
      "Dynamic pricing algorithms",
      "Seasonal demand optimization",
      "Competitor analysis"
    ],
    benefit: "30% higher average returns"
  },
  {
    problem: "Lack of transparency in reporting?",
    agitate: "You need to know exactly what's happening with your investment. Hidden fees and unclear reporting create distrust.",
    solution: "Complete transparency with detailed monthly reports, real-time dashboards, and full financial visibility.",
    icon: Users,
    title: "Transparent Reporting & Communication",
    features: [
      "Real-time owner dashboard",
      "Detailed monthly reports",
      "Transparent fee structure",
      "Direct communication with your manager"
    ],
    benefit: "100% transparent operations"
  },
  {
    problem: "Missing out on market opportunities?",
    agitate: "The Cape Town rental market is constantly evolving. Without local expertise, you're missing growth opportunities.",
    solution: "Our deep local knowledge and market insights help you capitalize on every opportunity for growth.",
    icon: Phone,
    title: "Local Market Expertise",
    features: [
      "Deep Cape Town market knowledge",
      "Neighborhood-specific insights",
      "Market trend analysis",
      "Investment opportunity identification"
    ],
    benefit: "Stay ahead of market trends"
  }
];

export default function StrategicServicesSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            How We Solve Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">
              Property Management Problems
            </span>
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed">
            Every challenge you face as a property owner has a proven solution in our comprehensive management system.
          </p>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <ScrollReveal 
                key={index}
                delay={index * 150}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group"
              >
                {/* Problem Statement */}
                <div className="mb-6">
                  <div className="flex items-start space-x-3 mb-4">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">The Problem:</h3>
                      <p className="text-gray-700 text-sm italic">"{service.problem}"</p>
                    </div>
                  </div>
                  
                  <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg mb-4">
                    <p className="text-red-800 text-sm font-medium">{service.agitate}</p>
                  </div>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{service.title}</h4>
                      <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mt-1"></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{service.solution}</p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefit Highlight */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-800 text-sm">{service.benefit}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* CTA Section */}
        <ScrollReveal className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Property Investment?
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Join 150+ property owners who've already discovered the smarter way to manage their Cape Town investments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/rental-appraisal">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Get Your Free Appraisal
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/case-studies">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300"
                >
                  View Success Stories
                </Button>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

