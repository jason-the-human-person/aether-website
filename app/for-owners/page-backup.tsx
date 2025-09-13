import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  CheckCircle, 
  TrendingUp, 
  Shield, 
  BarChart3, 
  DollarSign, 
  Eye,
  ArrowRight,
  Building,
  Clock,
  Users
} from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function ForOwnersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                Your Personal Owner Dashboard
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Whether you're local or based abroad, we deliver a hands-off, high-yield service that makes your property work harder for you. Your personal Owner Dashboard offers full oversight with total transparency.
              </p>
              <Link href="/owner-portal/dashboard">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Access Owner Portal
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="w-full py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Complete Investment Oversight
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Monitor your property investment with real-time data, comprehensive reporting, and transparent financial tracking.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <Eye className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Real-time Visibility</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Real-time visibility into bookings, guest activity, and earnings with live dashboard updates.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <Shield className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Full Control</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Full control over availability, rates, and minimum stay rules through your personalized dashboard.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <BarChart3 className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Monthly Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Downloadable monthly reports with detailed financial breakdowns and performance analytics.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <DollarSign className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Financial Transparency</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Peace of mind with nothing hidden - complete financial transparency and detailed expense tracking.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Performance Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Advanced analytics showing ROI, occupancy rates, and revenue trends to optimize your investment.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <Building className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Portfolio Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Manage multiple properties from a single dashboard with consolidated reporting and insights.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="w-full py-12 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Your Investment Command Center
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Access comprehensive analytics, financial reports, and property insights through your personalized owner portal.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    Executive Dashboard
                  </CardTitle>
                  <CardDescription>
                    Real-time portfolio overview with key performance indicators
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Portfolio Value</span>
                      <span className="text-sm font-semibold">$2.4M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Monthly Revenue</span>
                      <span className="text-sm font-semibold">$18,500</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Occupancy Rate</span>
                      <span className="text-sm font-semibold">94%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    Financial Center
                  </CardTitle>
                  <CardDescription>
                    Interactive statements and detailed financial analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Net Operating Income</span>
                      <span className="text-sm font-semibold">$14,200</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Operating Expenses</span>
                      <span className="text-sm font-semibold">$4,300</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">ROI</span>
                      <span className="text-sm font-semibold text-green-600">12.4%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 bg-blue-600 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Take Control of Your Investment?
            </h2>
            <p className="max-w-2xl mx-auto text-lg mb-8 text-white/80">
              Join property owners who trust AetherNest to maximize their returns with complete transparency and professional management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote">
                <Button size="lg" variant="secondary" className="bg-white hover:bg-gray-100 text-blue-600">
                  Get Started Today
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Contact Us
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


