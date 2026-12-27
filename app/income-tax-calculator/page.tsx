import type { Metadata } from 'next';
import IncomeTaxSeoClient from '@/components/seo/IncomeTaxSeoClient';

export const metadata: Metadata = {
  title: 'TG Govt Employee Income Tax Calculator (FY 2025–26 & 2026–27)',
  description:
    'Compare Old vs New Tax Regime for Telangana govt employees: ₹12.75L tax-free threshold, Marginal Relief, 14% CPS u/s 80CCD(2), required sections, monthly TDS & Excel workbook.',
  alternates: { canonical: '/income-tax-calculator' },
};

export default function IncomeTaxCalculatorPage() {
  return <IncomeTaxSeoClient />;
}
