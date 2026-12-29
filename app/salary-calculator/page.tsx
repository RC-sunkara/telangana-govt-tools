import type { Metadata } from 'next';
import SalarySeoClient from '@/components/seo/SalarySeoClient';

export const metadata: Metadata = {
  title: 'Telangana Salary Calculator (RPS 2020 & UGC 2016 / 7th CPC • Lecturers)',
  description:
    'Free Telangana (TG) salary & payslip calculator for State RPS 2020 (40.04% DA) & UGC 2016 / 7th CPC Lecturers & Professors (Levels 10–15, 53% TG DA / 63% Central ref, HRA, NEHS 1.5%, CPS/GPF, PT).',
  alternates: { canonical: '/salary-calculator' },
};

export default function SalaryCalculatorPage() {
  return <SalarySeoClient initialTab="payslip" />;
}
