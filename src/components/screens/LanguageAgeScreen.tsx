import React from 'react';
import { ArrowRight, Globe, Shield, Volume2, VolumeX } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { AgeGroup, Language } from '../../types/game';

interface LanguageAgeScreenProps {
  language: Language;
  ageGroup: AgeGroup;
  soundEnabled: boolean;
  onChangeLanguage: (lang: Language) => void;
  onChangeAgeGroup: (age: AgeGroup) => void;
  onToggleSound: () => void;
  onContinue: () => void;
}

export const LanguageAgeScreen: React.FC<LanguageAgeScreenProps> = ({
  language,
  ageGroup,
  soundEnabled,
  onChangeLanguage,
  onChangeAgeGroup,
  onToggleSound,
  onContinue,
}) => {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] items-center justify-center px-6 py-8">
      <div className="w-full max-w-2xl rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/94 p-6 shadow-[0_24px_60px_rgba(6,14,28,0.85)] sm:p-8">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-[#55DDF2]">
            {t(UI_TEXT.setupScreen.title, language)}
          </h1>
          <p className="mt-2 text-sm text-[#FFF0D8]/85 sm:text-base">
            {t(UI_TEXT.setupScreen.subtitle, language)}
          </p>
        </div>

        {/* Language Choice */}
        <div className="mt-7">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[#FFF0D8]">
            <Globe className="h-4 w-4 text-[#55DDF2]" aria-hidden="true" />
            <span>{t(UI_TEXT.setupScreen.languageLabel, language)}</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`rounded-xl border px-4 py-4 text-center transition-all cursor-pointer ${
                language === 'en'
                  ? 'border-[#55DDF2] bg-[#25466B] text-[#55DDF2] shadow-[0_0_24px_rgba(85,221,242,0.2)]'
                  : 'border-[#FFF0D8]/15 bg-[#101F38]/75 text-[#FFF0D8]/80 hover:border-[#55DDF2]/50'
              }`}
            >
              <span className="block font-display text-lg font-bold">English</span>
              <span className="mt-0.5 block text-xs opacity-80">Left-to-Right</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeLanguage('ar')}
              className={`rounded-xl border px-4 py-4 text-center transition-all cursor-pointer ${
                language === 'ar'
                  ? 'border-[#55DDF2] bg-[#25466B] text-[#55DDF2] shadow-[0_0_24px_rgba(85,221,242,0.2)]'
                  : 'border-[#FFF0D8]/15 bg-[#101F38]/75 text-[#FFF0D8]/80 hover:border-[#55DDF2]/50'
              }`}
            >
              <span className="block font-display text-lg font-bold">العربية</span>
              <span className="mt-0.5 block text-xs opacity-80">من اليمين إلى اليسار</span>
            </button>
          </div>
        </div>

        {/* Age Group Choice */}
        <div className="mt-6">
          <p className="mb-2.5 text-sm font-semibold text-[#FFF0D8]">
            {t(UI_TEXT.setupScreen.ageLabel, language)}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onChangeAgeGroup('7-10')}
              className={`text-start rounded-xl border p-4 transition-all cursor-pointer ${
                ageGroup === '7-10'
                  ? 'border-[#F6BD68] bg-[#25466B] shadow-[0_0_24px_rgba(246,189,104,0.2)]'
                  : 'border-[#FFF0D8]/15 bg-[#101F38]/75 hover:border-[#F6BD68]/50'
              }`}
            >
              <span className="block font-display text-lg font-bold text-[#F6BD68]">
                {t(UI_TEXT.setupScreen.age710Title, language)}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#FFF0D8]/85">
                {t(UI_TEXT.setupScreen.age710Desc, language)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeAgeGroup('11-15')}
              className={`text-start rounded-xl border p-4 transition-all cursor-pointer ${
                ageGroup === '11-15'
                  ? 'border-[#F6BD68] bg-[#25466B] shadow-[0_0_24px_rgba(246,189,104,0.2)]'
                  : 'border-[#FFF0D8]/15 bg-[#101F38]/75 hover:border-[#F6BD68]/50'
              }`}
            >
              <span className="block font-display text-lg font-bold text-[#F6BD68]">
                {t(UI_TEXT.setupScreen.age1115Title, language)}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#FFF0D8]/85">
                {t(UI_TEXT.setupScreen.age1115Desc, language)}
              </span>
            </button>
          </div>
        </div>

        {/* Sound Toggle & Privacy Promise */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#FFF0D8]/10 bg-[#101F38]/70 px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-[#32B8B5]">
            <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.setupScreen.privacyPromise, language)}</span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#9C78D3]/40 bg-[#25466B] px-3 py-1.5 text-xs font-semibold text-[#FFF0D8] hover:border-[#55DDF2] shrink-0 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#55DDF2]" /> : <VolumeX className="h-3.5 w-3.5 text-[#E78CB5]" />}
            <span>{soundEnabled ? t(UI_TEXT.setupScreen.soundOn, language) : t(UI_TEXT.setupScreen.soundOff, language)}</span>
          </button>
        </div>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-2 rounded-xl bg-[#55DDF2] px-8 py-3.5 text-sm font-bold text-[#101F38] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#32B8B5] cursor-pointer"
          >
            <span>{t(UI_TEXT.setupScreen.enterWorldsBtn, language)}</span>
            <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
