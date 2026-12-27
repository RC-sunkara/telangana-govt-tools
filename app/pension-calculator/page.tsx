import type { Metadata } from 'next';
import SalarySeoClient from '@/components/seo/SalarySeoClient';

export const metadata: Metadata = {
  title: 'Telangana Pension Calculator (Age 61 • Commutation • ₹16L DCRG • 75+)',
  description:
    'Estimate Telangana Revised Pension Rules 1980 benefits: 50% Basic Pension, 40.04% DR, 40% Commutation lump sum, ₹16L DCRG gratuity cap, 300-day EL encashment & 75+ additional quantum.',
  alternates: { canonical: '/pension-calculator' },
};

export default function PensionCalculatorPage() {
  return <SalarySeoClient initialTab="pension" />;
}
