'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TELANGANA_CALCULATOR_PAGES } from '@/data/telanganaPages';
import { BILLING_CONFIG } from '@/lib/accessControl';
import { useLanguage } from '@/context/LanguageContext';
import DailyRuleChallenge from '@/components/DailyRuleChallenge';
import OfficeUtilitiesHub from '@/components/OfficeUtilitiesHub';
import DeptTestSimulator from '@/components/DeptTestSimulator';
import RuleAssignmentsAndTypingTab from '@/components/RuleAssignmentsAndTypingTab';
import EmployeeOtpLoginModal from '@/components/EmployeeOtpLoginModal';
import LoginWelcomeSplash from '@/components/LoginWelcomeSplash';
import AdSenseUnit from '@/components/AdSenseUnit';

type PortalTab = 'CALCULATORS' | 'UTILITIES' | 'DEPT_TEST' | 'ASSIGNMENTS';

export default function PortalWorkspace() {
  const { lang, toggleLang } = useLanguage();
  const [activeTab, setActiveTab] = useState<PortalTab>('CALCULATORS');
  const [loginOpen, setLoginOpen] = useState(false);
  const [splashVisible, setSplashVisible] = useState(false);
  const [signedInUser, setSignedInUser] = useState<{ name: string; id: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Top Status & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">
            ✨ {lang === 'TE' ? BILLING_CONFIG.promoLabelTE : BILLING_CONFIG.promoLabel}
          </span>
          {signedInUser && (
            <span className="text-xs font-bold text-slate-700">
              🙏🏻 {signedInUser.name} ({signedInUser.id})
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            {lang === 'TE' ? '🌐 English' : '🌐 తెలుగు'}
          </button>
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
          >
            {signedInUser ? 'Switch ID' : 'Employee OTP Login'}
          </button>
        </div>
      </div>

      {/* Main Portal Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'CALCULATORS', label: lang === 'TE' ? '🧮 క్యాలిక్యులేటర్లు' : '🧮 Calculators & Daily Rule' },
          { id: 'UTILITIES', label: lang === 'TE' ? '🏢 ఆఫీస్ & ట్యాక్స్ హబ్' : '🏢 Office Utilities & Tax' },
          { id: 'DEPT_TEST', label: lang === 'TE' ? '📝 డిపార్ట్‌మెంటల్ టెస్ట్' : '📝 Dept Test Simulator' },
          { id: 'ASSIGNMENTS', label: lang === 'TE' ? '🎓 అసైన్‌మెంట్స్ & టైపింగ్' : '🎓 Assignments & Typing' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as PortalTab)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
              activeTab === tab.id
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'CALCULATORS' && (
        <div className="space-y-8">
          <DailyRuleChallenge />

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
        </div>
      )}

      {activeTab === 'UTILITIES' && <OfficeUtilitiesHub />}
      {activeTab === 'DEPT_TEST' && <DeptTestSimulator />}
      {activeTab === 'ASSIGNMENTS' && <RuleAssignmentsAndTypingTab />}

      <AdSenseUnit adSlot="1234567890" />

      <EmployeeOtpLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={(name, id) => {
          setSignedInUser({ name, id });
          setLoginOpen(false);
          setSplashVisible(true);
        }}
      />

      <LoginWelcomeSplash
        visible={splashVisible}
        employeeName={signedInUser?.name}
        onDismiss={() => setSplashVisible(false)}
      />
    </div>
  );
}
