import React from 'react';
import { ArrowLeft, BookOpen, Cpu, KeyRound, ShieldCheck } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { Language } from '../../types/game';

interface ParentInfoScreenProps {
  language: Language;
  onBack: () => void;
}

export const ParentInfoScreen: React.FC<ParentInfoScreenProps> = ({ language, onBack }) => {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] items-start justify-center px-4 py-8 md:px-8">
      <div className="w-full max-w-4xl space-y-6 rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/95 p-6 shadow-[0_24px_60px_rgba(6,14,28,0.88)] sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#FFF0D8]/10 pb-5">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#55DDF2]">
              {t(UI_TEXT.parentScreen.title, language)}
            </h1>
            <p className="mt-1.5 text-sm text-[#FFF0D8]/85 sm:text-base">
              {t(UI_TEXT.parentScreen.subtitle, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl bg-[#55DDF2] px-4 py-2.5 text-xs font-bold text-[#101F38] hover:bg-[#32B8B5] cursor-pointer"
          >
            <ArrowLeft className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>{t(UI_TEXT.parentScreen.backBtn, language)}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Educational Objectives */}
          <div className="rounded-xl border border-[#F6BD68]/35 bg-[#101F38]/85 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#F6BD68]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <h2>{t(UI_TEXT.parentScreen.objectivesTitle, language)}</h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#FFF0D8]/90">
              {UI_TEXT.parentScreen.objectivesList[language].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F6BD68]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Child Safety & Privacy */}
          <div className="rounded-xl border border-[#32B8B5]/45 bg-[#101F38]/85 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#32B8B5]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <h2>{t(UI_TEXT.parentScreen.safetyTitle, language)}</h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#FFF0D8]/90">
              {UI_TEXT.parentScreen.safetyList[language].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#32B8B5]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* AI Transparency & Future Access Model */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#9C78D3]/40 bg-[#101F38]/85 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#9C78D3]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <h2>{t(UI_TEXT.parentScreen.aiTitle, language)}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#FFF0D8]/90">
              {t(UI_TEXT.parentScreen.aiDesc, language)}
            </p>
          </div>

          <div className="rounded-xl border border-[#E78CB5]/40 bg-[#101F38]/85 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#E78CB5]">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <h2>{t(UI_TEXT.parentScreen.accessTitle, language)}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#FFF0D8]/90">
              {t(UI_TEXT.parentScreen.accessDesc, language)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
