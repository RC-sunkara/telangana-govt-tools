import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, Noto_Sans_Telugu } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import TopNavbar from '@/components/layout/TopNavbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-telugu',
});

export const viewport: Viewport = {
  themeColor: '#edf1f6',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL || 'https://tgdesk.in').replace(/\/$/, '')),
  title: {
    default: 'TG Employee Services Hub — Salary Calculator, Leave, IFMIS & Manuals',
    template: '%s | TG Employee Services Hub',
  },
  description:
    'Simple, free, anonymous Telangana (TG) employee workspace: Salary Calculator, Leave Applications, IFMIS Tutorials (61 videos + 16 slide guides), PGDCA MS Office Course, Typing Master, 40 Office Manuals & TGPSC Departmental Tests.',
  manifest: '/manifest.json',
};

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const enableAdSense = ADSENSE_CLIENT_ID.startsWith('ca-pub-');

  return (
    <html lang="en" className={`${inter.variable} ${notoSansTelugu.variable}`}>
      <body className="min-h-screen flex flex-col neu-surface text-slate-900 font-sans antialiased">
        {enableAdSense && (
          <Script
            id="google-adsense"
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          />
        )}
        <LanguageProvider>
          <TopNavbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
