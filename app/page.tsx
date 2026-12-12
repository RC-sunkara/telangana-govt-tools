import Link from 'next/link';
import { TELANGANA_CALCULATOR_PAGES } from '@/data/telanganaPages';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-slate-200 text-slate-800 rounded-full">
          Telangana RPS 2020 • G.O.Ms.No.51 • Establishment Utilities
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4">
          Telangana Govt Employees Pay, Pension & Service Rule Calculators
        </h1>
        <p className="text-slate-600 mt-3 text-base">
          Calculate exact RPS 2020 DA/DR arrears (GPF & CPS), compare Promotion / AAS pay fixation, estimate
          retirement corpus (Age 61 & ₹16L DCRG), and download official A4 Word (.docx) statements.
        </p>
      </section>

      {/* Tool Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TELANGANA_CALCULATOR_PAGES.map((tool) => (
          <Link
            key={tool.slug}
            href={`/calculators/${tool.slug}`}
            className="group flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-slate-400 transition"
          >
            <div>
              <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold uppercase rounded bg-slate-100 text-slate-700">
                {tool.categoryBadge}
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-3 group-hover:text-blue-700 transition">
                {tool.h1}
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{tool.subtitle}</p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-800">
              <span>Open Free Calculator</span>
              <span className="group-hover:translate-x-1 transition">→</span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
