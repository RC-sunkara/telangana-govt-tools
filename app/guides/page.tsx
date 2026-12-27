import type { Metadata } from 'next';
import GuidesHubClient from '@/components/seo/GuidesHubClient';

export const metadata: Metadata = {
  title: '16 Telangana IFMIS Bill Guides (Form-47, Arrears, e-Sign, Pension)',
  description:
    'Step-by-step bilingual EN/TE Telangana IFMIS bill preparation guides: Form-47 monthly salary, increment/pay-fixation arrears, e-Sign, EL encashment, e-Pension, e-GPF, e-SR & works bills.',
  alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
  return <GuidesHubClient />;
}
