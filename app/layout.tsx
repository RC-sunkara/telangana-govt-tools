import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_Telugu } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import TopNavbar from '@/components/layout/TopNavbar';
import Footer from '@/components/layout/Footer';
import EbujjiAssistant from '@/components/EbujjiAssistant';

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
    'Simple, free, anonymous Telangana (TG) employee workspace: Salary Calculator, Leave Applications, IFMIS Tutorials (62 videos + 16 slide guides), Typing Master, 40 Office Manuals & TGPSC Departmental Tests.',
  manifest: '/manifest.json',
};

const RAW_ADSENSE_ID = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '')
  .trim()
  .replace(/^["']|["']$/g, '');
const ADSENSE_CLIENT_ID = /^ca-pub-\d{10,20}$/.test(RAW_ADSENSE_ID)
  ? RAW_ADSENSE_ID
  : 'ca-pub-4992313564428202';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansTelugu.variable}`}>
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col neu-surface text-slate-900 font-sans antialiased">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-slate-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
          >
            Skip to main content
          </a>
          <TopNavbar />
          <div id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">{children}</div>
          <Footer />
          <EbujjiAssistant />
        </LanguageProvider>
      </body>
    </html>
  );
}
