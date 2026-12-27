import type { Metadata } from 'next';
import DeptTestsSeoClient from '@/components/seo/DeptTestsSeoClient';

export const metadata: Metadata = {
  title: 'TGPSC Departmental Tests & 40 Office Manuals (Read-Only)',
  description:
    'Read 40 official DTA Treasury & MCRHRD office manuals, 17 TGPSC Departmental Test sheets (PC-001 to 162, With/Without Books filter) and 16 study guides online.',
  alternates: { canonical: '/departmental-tests' },
};

export default function DepartmentalTestsPage() {
  return <DeptTestsSeoClient />;
}
