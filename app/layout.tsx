import type { Metadata } from 'next';
import Link from 'next/link';
import { Geist, Geist_Mono } from 'next/font/google';
import GovNewsBanner from '@/components/GovNewsBanner';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TG Govt Employees Pay, Pension & Service Rule Calculators (RPS 2020)',
  description:
    'Calculate Telangana RPS 2020 DA arrears (GPF/CPS), Promotion & AAS pay fixation, Pension, Commutation, ₹16L Gratuity, Surrender Leave & Secretariat Letters.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <LanguageProvider>
          <GovNewsBanner />
          <header className="border-b border-slate-200 bg-white">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <Link href="/" className="font-bold text-slate-900 text-base tracking-tight">
                TG Govt Service Tools
              </Link>
              <nav className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
                <Link href="/calculators/telangana-da-arrears-calculator-rps-2020" className="hover:text-slate-900">
                  DA Arrears
                </Link>
                <Link href="/calculators/telangana-pay-fixation-calculator-promotion-aas" className="hover:text-slate-900">
                  Promotion / AAS
                </Link>
                <Link href="/calculators/telangana-pension-commutation-gratuity-calculator" className="hover:text-slate-900">
                  Pension & Gratuity
                </Link>
                <Link href="/calculators/telangana-surrender-leave-encashment-calculator" className="hover:text-slate-900">
                  Surrender Leave
                </Link>
                <Link href="/calculators/telangana-govt-employee-leave-noc-letter-generator" className="hover:text-slate-900">
                  Service Letters
                </Link>
              </nav>
            </div>
          </header>
          <div className="flex-1">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  );
}
