import type { Metadata } from 'next';
import DeptTestsSeoClient from '@/components/seo/DeptTestsSeoClient';

export const metadata: Metadata = {
  title: 'TGPSC Departmental Tests & 40 Office Manuals (Official .gov.in Links)',
  description:
    'Browse bilingual summaries with direct official .gov.in links to 40 DTA Treasury & MCRHRD manuals, 17 TGPSC Departmental Test sheets (PC-001 to 162) and 16 study guides.',
  alternates: { canonical: '/departmental-tests' },
};

export default function DepartmentalTestsPage() {
  return <DeptTestsSeoClient />;
}
