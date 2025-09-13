'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Linkedin, 
  Mail, 
  Phone, 
  Award, 
  Users, 
  TrendingUp,
  Shield,
  Clock
} from 'lucide-react';

const teamMembers = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    experience: "15+ years",
    specialization: "Property Investment Strategy",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    bio: "Sarah founded Aether Nest Estates after 15 years in Cape Town's property market. She's helped over 200 property owners maximize their returns while maintaining the highest standards of service.",
    achievements: [
      "R500M+ in properties under management",
      "98.7% client retention rate",
      "Property Investment Advisor of the Year 2023"
    ],
    email: "sarah@aethernest.co.za",
    phone: "+27 21 418 4035",
    linkedin: "https://linkedin.com/in/sarah-mitchell-aethernest"
  },
  {
    name: "David Chen",
    role: "Head of Operations",
    experience: "12+ years",
    specialization: "Tenant Relations & Maintenance",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "David oversees all day-to-day operations, ensuring seamless property management. His background in hospitality and customer service ensures exceptional tenant experiences.",
    achievements: [
      "24/7 response team management",
      "99.2% tenant satisfaction rate",
      "R18M damage protection program"
    ],
    email: "david@aethernest.co.za",
    phone: "+27 21 418 4036",
    linkedin: "https://linkedin.com/in/david-chen-aethernest"
  },
  {
    name: "Jennifer Williams",
    role: "Financial Director",
    experience: "18+ years",
    specialization: "Revenue Optimization & Compliance",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    bio: "Jennifer manages all financial aspects, from dynamic pricing to SARS compliance. Her expertise in Cape Town's rental market ensures maximum returns for property owners.",
    achievements: [
      "30% average income increase for clients",
      "100% SARS compliance record",
      "Chartered Accountant (SA)"
    ],
    email: "jennifer@aethernest.co.za",
    phone: "+27 21 418 4037",
    linkedin: "https://linkedin.com/in/jennifer-williams-aethernest"
  },
  {
    name: "Michael Rodriguez",
    role: "Head of Marketing & Leasing",
    experience: "10+ years",
    specialization: "Market Analysis & Tenant Acquisition",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "Michael leads our marketing efforts and tenant acquisition strategies. His deep understanding of Cape Town's diverse neighborhoods ensures optimal property positioning.",
    achievements: [
      "98.7% average occupancy rate",
      "15-day average vacancy period",
      "Digital Marketing Excellence Award 2023"
    ],
    email: "michael@aethernest.co.za",
    phone: "+27 21 418 4038",
    linkedin: "https://linkedin.com/in/michael-rodriguez-aethernest"
  }
];

const companyStats = [
  {
    icon: Users,
    value: "150+",
    label: "Property Owners",
    description: "Trust us with their investments"
  },
  {
    icon: TrendingUp,
    value: "R18M",
    label: "Properties Under Management",
    description: "Total portfolio value"
  },
  {
    icon: Shield,
    value: "98.7%",
    label: "Occupancy Rate",
    description: "Industry-leading performance"
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Support",
    description: "Always available for you"
  }
];

export default function MeetTheTeamSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Meet the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Experts Behind Your Success
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our experienced team combines deep local knowledge with proven expertise to deliver exceptional results for every property owner.
          </p>
        </div>

        {/* Company Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {companyStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </div>
            );
          })}
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-6">
                {/* Profile Image */}
                <div className="relative mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={200}
                    height={200}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Member Info */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-1">{member.role}</p>
                  <Badge variant="secondary" className="text-xs">
                    {member.experience} experience
                  </Badge>
                </div>

                {/* Specialization */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-2">Specializes in:</p>
                  <p className="text-sm text-gray-700">{member.specialization}</p>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {member.bio}
                </p>

                {/* Key Achievements */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Key Achievements:</p>
                  <ul className="space-y-1">
                    {member.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="text-xs text-gray-600 flex items-start">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact Links */}
                <div className="flex justify-center space-x-3 pt-4 border-t border-gray-100">
                  <a
                    href={`mailto:${member.email}`}
                    className="w-8 h-8 bg-blue-100 hover:bg-blue-200 rounded-full flex items-center justify-center transition-colors duration-200"
                    title={`Email ${member.name}`}
                  >
                    <Mail className="w-4 h-4 text-blue-600" />
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="w-8 h-8 bg-green-100 hover:bg-green-200 rounded-full flex items-center justify-center transition-colors duration-200"
                    title={`Call ${member.name}`}
                  >
                    <Phone className="w-4 h-4 text-green-600" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-blue-100 hover:bg-blue-200 rounded-full flex items-center justify-center transition-colors duration-200"
                    title={`LinkedIn profile`}
                  >
                    <Linkedin className="w-4 h-4 text-blue-600" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose Our Team */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12 border border-blue-200">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Why Property Owners Choose Our Team
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team combines decades of experience with cutting-edge technology to deliver results that exceed expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Proven Track Record</h4>
              <p className="text-gray-600">
                Over 15 years of experience managing Cape Town properties with consistently high occupancy rates and satisfied clients.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Local Expertise</h4>
              <p className="text-gray-600">
                Deep understanding of Cape Town's unique market dynamics, from load shedding solutions to tourism regulations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Personal Service</h4>
              <p className="text-gray-600">
                Direct access to your dedicated property manager with transparent communication and regular updates.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Work with Cape Town's Leading Property Management Team?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join 150+ property owners who trust our experienced team to maximize their returns and minimize their stress.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Get Your Free Consultation
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
            >
              Meet the Team in Person
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

