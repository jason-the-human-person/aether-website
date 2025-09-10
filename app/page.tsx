import Header from '@/components/header';
import Footer from '@/components/footer';
import CookieBanner from '@/components/cookie-banner';
import HeroCarousel from '@/components/hero-carousel';
import StrategicServicesSection from '@/components/strategic-services-section';
import StrategicTestimonialSlider from '@/components/strategic-testimonial-slider';
import RentalAppraisalCalculator from '@/components/rental-appraisal-calculator';
import MeetTheTeamSection from '@/components/meet-the-team-section';
import ResourceHubSection from '@/components/resource-hub-section';
import ParallaxPhones from '@/components/parrallax-phones';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Header />
      <main className="flex-1">
        {/* Hero Carousel - Trust Funnel Step 1: Attention */}
        <HeroCarousel />

        {/* Rental Appraisal Calculator - Lead Magnet */}
        <RentalAppraisalCalculator />

        {/* Strategic Services Section - Trust Funnel Step 2: Interest */}
        <StrategicServicesSection />

        {/* Strategic Testimonial Slider - Trust Funnel Step 3: Desire */}
        <StrategicTestimonialSlider />

        {/* Parallax Phones Section - Mobile App Showcase */}
        <ParallaxPhones />

        {/* Meet the Team Section - Build Trust */}
        <MeetTheTeamSection />

        {/* Resource Hub Section - Authority & SEO */}
        <ResourceHubSection />

        {/* Final CTA Section - Trust Funnel Step 4: Action */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Property Investment?
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-white/80 mb-8">
              Join 150+ property owners who've already discovered the smarter way to manage their Cape Town investments. 
              Get your free rental appraisal and see what your property could earn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/rental-appraisal">
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  Get Your Free Appraisal
                </button>
              </a>
              <a href="/contact">
                <button className="border-2 border-white/40 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-lg backdrop-blur-sm transition-all duration-300">
                  Schedule Consultation
                </button>
              </a>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">150+</div>
                <div className="text-white/70 text-sm">Property Owners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">98.7%</div>
                <div className="text-white/70 text-sm">Occupancy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">R18M</div>
                <div className="text-white/70 text-sm">Properties Managed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">30%</div>
                <div className="text-white/70 text-sm">Higher Returns</div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
