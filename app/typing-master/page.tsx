import type { Metadata } from 'next';
import TypingMasterPageClient from '@/components/TypingMasterPageClient';

export const metadata: Metadata = {
  title: 'Daily Typing Master — English & తెలుగు Office Practice',
  description:
    'Free, 100% anonymous daily typing practice for Telangana (TG) government staff with live WPM, CPM, accuracy highlighting, Telugu drills, and next-key keyboard guide.',
  alternates: {
    canonical: '/typing-master',
  },
};

export default function TypingMasterPage() {
  return <TypingMasterPageClient />;
}
