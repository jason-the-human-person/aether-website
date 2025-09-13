import { Metadata } from 'next';
import Header from '@/components/header';
import Footer from '@/components/footer';
import MeetTheTeamSection from '@/components/meet-the-team-section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Award, Users, TrendingUp, Shield, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Cape Town Property Management Experts | Aether Nest Estates',
  description: 'Learn about Aether Nest Estates, Cape Town\'s leading property management company. 15+ years experience, 150+ properties managed, 98.7% occupancy rate.',
  keywords: 'about Aether Nest Estates, Cape Town property management company, property management team, company history',
};

const achievements = [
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
    value: "15+",
    label: "Years Experience",
    description: "Proven track record"
  }
];

const values = [
  {
    title: "Transparency",
    description: "Complete visibility into every aspect of your property's management with detailed reporting and open communication.",
    icon: "🔍"
  },
  {
    title: "Excellence",
    description: "We maintain the highest standards in everything we do, from tenant screening to property maintenance.",
    icon: "⭐"
  },
  {
    title: "Innovation",
    description: "We use cutting-edge technology and proven strategies to maximize your returns and streamline operations.",
    icon: "🚀"
  },
  {
    title: "Integrity",
    description: "Honest, ethical business practices with complete transparency in all our dealings and reporting.",
    icon: "🤝"
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Aether Nest Estates
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8">
              Cape Town's most trusted property management company, dedicated to maximizing your investment returns while eliminating your stress.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Our Story: Built on Trust and Results
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded in 2009, Aether Nest Estates began with a simple mission: to transform property investment
                  from a source of stress into a source of passive income for Cape Town property owners.
                </p>
                <p>
                  What started as a small team managing a handful of properties has grown into Cape Town's most
                  trusted property management company, now managing over R18 million in property value across
                  the city's most sought-after locations.
                </p>
                <p>
                  Our success is built on three pillars: <strong>Peace of Mind</strong>, <strong>Profitability</strong>,
                  and <strong>Professionalism</strong>. We believe that property investment should be effortless
                  for you, which is why we handle every detail with the utmost care and expertise.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-lg text-gray-700 mb-6">
                "To protect your investment and maximize your returns effortlessly,
                so you can enjoy the benefits of property ownership without the stress."
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">15+ years of proven experience</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">150+ satisfied property owners</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">98.7% average occupancy rate</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">30% average income increase</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Our Track Record Speaks for Itself
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers don't lie. Here's what we've achieved for our clients over the years.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{achievement.value}</div>
                  <div className="text-gray-600 font-medium">{achievement.label}</div>
                  <div className="text-sm text-gray-500">{achievement.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide every decision we make and every interaction we have with our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
                <CardHeader>
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <CardTitle className="text-xl font-bold text-gray-900">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <MeetTheTeamSection />

      {/* Awards & Recognition */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Our commitment to excellence has been recognized by industry leaders and our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Property Investment Advisor of the Year 2023</h3>
              <p className="text-white/80">Cape Town Property Management Association</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Excellence in Customer Service 2022</h3>
              <p className="text-white/80">South African Property Management Awards</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Property Management Company 2021</h3>
              <p className="text-white/80">Cape Town Business Excellence Awards</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Ready to Work with Cape Town's Leading Property Management Team?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join 150+ property owners who trust our experienced team to maximize their returns and minimize their stress.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/rental-appraisal">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Your Free Consultation
              </Button>
            </a>
            <a href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
              >
                Meet the Team
              </Button>
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

