import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { TELANGANA_CALCULATOR_PAGES } from '@/data/telanganaPages';
import CalculatorClientShell from '@/components/CalculatorClientShell';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TELANGANA_CALCULATOR_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = TELANGANA_CALCULATOR_PAGES.find((p) => p.slug === slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: `/calculators/${page.slug}` },
  };
}

export default async function CalculatorLandingPage({ params }: PageProps) {
  const { slug } = await params;
  const page = TELANGANA_CALCULATOR_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      {/* Razorpay Checkout SDK */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      {/* JSON-LD Structured FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-slate-500 mb-4 flex items-center gap-2">
        <Link href="/" className="hover:text-slate-900 underline">
          All Calculators
        </Link>
        <span>/</span>
        <span className="text-slate-700 font-medium">{page.categoryBadge}</span>
      </nav>

      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{page.h1}</h1>
        <p className="text-slate-600 mt-2">{page.subtitle}</p>
        <p className="text-xs text-slate-500 mt-1">{page.ruleCitation}</p>
      </header>

      <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <CalculatorClientShell
          toolType={page.toolType}
          defaultLetterCategory={page.defaultLetterCategory}
        />
      </section>

      <section className="mt-10 space-y-6">
        <h2 className="text-xl font-semibold text-slate-900">
          Frequently Asked Rules & Calculation Questions
        </h2>
        {page.faqs.map((faq, idx) => (
          <div key={idx} className="border-b border-slate-200 pb-4">
            <h3 className="font-medium text-slate-900">{faq.question}</h3>
            <p className="text-slate-600 text-sm mt-1">{faq.answer}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
