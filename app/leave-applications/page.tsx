import type { Metadata } from 'next';
import LeaveSeoClient from '@/components/seo/LeaveSeoClient';

export const metadata: Metadata = {
  title: 'TG Govt Leave & NEHS Applications (16 Formats — CL, EL, Medical, Refund .docx)',
  description:
    '16 ready A4 Word (.docx) templates for Telangana govt staff: CL, OH, EL, Surrender, Medical, HPL, Joining Report, Maternity, Paternity, CCL, SCL, EOL, NOC, NEHS Double-Cut Refund & DDO/STO Data Update.',
  alternates: { canonical: '/leave-applications' },
};

export default function LeaveApplicationsPage() {
  return <LeaveSeoClient />;
}
