import PortalWorkspace from '@/components/PortalWorkspace';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-slate-200 text-slate-800 rounded-full">
          TG RPS 2020 • G.O.Ms.No.51 • Establishment Utilities
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4">
          TG Govt Employees & Pensioners Pay, Tax & Service Rule Portal
        </h1>
        <p className="text-slate-600 mt-3 text-base">
          Calculate exact RPS 2020 DA/DR arrears (GPF & CPS), compare Promotion / AAS pay fixation, optimize
          Income Tax (.xlsx), draft DOM Note-Files, and practice Departmental Tests & Secretariat Typing.
        </p>
      </section>

      <PortalWorkspace />
    </main>
  );
}
