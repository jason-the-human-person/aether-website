import RentalAppraisalCalculator from '@/components/rental-appraisal-calculator';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Rental Appraisal - Get Your Property Income Estimate | Aether Nest Estates',
  description: 'Get a free, detailed rental appraisal for your Cape Town property. Discover what your investment could earn with our professional management. No obligation, instant results.',
  keywords: 'rental appraisal, property valuation, Cape Town rental income, property management estimate, rental calculator',
};

export default function RentalAppraisalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <RentalAppraisalCalculator />
    </div>
  );
}

