import type { Metadata } from 'next';
import SalarySeoClient from '@/components/seo/SalarySeoClient';

export const metadata: Metadata = {
  title: 'Telangana Salary Calculator (RPS 2020 • 40.04% DA • HRA • Payslip)',
  description:
    'Free Telangana (TG) govt employee salary & payslip calculator: RPS 2020 Master Scale, 40.04% DA, HRA (24/17/13/11%), CPS/GPF, TSGLI, EHS, PT, Increment, DA & PRC comparison.',
  alternates: { canonical: '/salary-calculator' },
};

export default function SalaryCalculatorPage() {
  return <SalarySeoClient initialTab="payslip" />;
}
