import type { Metadata } from 'next';
import LeaveSeoClient from '@/components/seo/LeaveSeoClient';

export const metadata: Metadata = {
  title: 'TG Govt Leave Applications (CL, EL, Medical, HPL, Maternity, CCL .docx)',
  description:
    '14 ready A4 Word (.docx) leave application templates for Telangana govt staff: Casual Leave, Optional Holiday, EL, Surrender, Medical, HPL, Joining Report, Maternity, Paternity, CCL, SCL, EOL & NOC.',
  alternates: { canonical: '/leave-applications' },
};

export default function LeaveApplicationsPage() {
  return <LeaveSeoClient />;
}
