import type { Metadata } from 'next';
import NehsGuideClient from '@/components/seo/NehsGuideClient';

export const metadata: Metadata = {
  title: 'Telangana NEHS Guide (1.5% Deduction, Room Slabs, Health Card & Refund)',
  description:
    'Complete 2026 guide to Telangana New Employees Health Scheme (NEHS, nehs.telangana.gov.in): G.O.Ms.No.79 1.5% Basic Pay/Pension calculator, single-cut double-deduction refund rules, ₹3L/episode cashless care, Pay Grade room slabs, dependents & Contact DDO/STO fix.',
  alternates: { canonical: '/nehs-guide' },
};

export default function NehsGuidePage() {
  return <NehsGuideClient />;
}
