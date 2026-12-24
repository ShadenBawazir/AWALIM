import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { CharacterId, Language } from '../../types/game';

interface CharacterSelectScreenProps {
  language: Language;
  selectedCharacter: CharacterId;
  onSelectCharacter: (id: CharacterId) => void;
  onContinue: () => void;
}

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  language,
  selectedCharacter,
  onSelectCharacter,
  onContinue,
}) => {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-between px-6 py-6 md:px-10 md:py-8 pointer-events-none">
      {/* Top Header */}
      <div className="mx-auto max-w-2xl text-center pointer-events-auto">
        <h1
          className="font-display text-3xl font-bold text-[#FFF0D8] sm:text-4xl"
          style={{ textShadow: '0 4px 20px rgba(16, 31, 56, 0.95)' }}
        >
          {t(UI_TEXT.characterScreen.title, language)}
        </h1>
        <p className="mt-2 text-sm text-[#FFF0D8]/90 sm:text-base">
          {t(UI_TEXT.characterScreen.subtitle, language)}
        </p>
        <p className="mt-1 text-xs font-medium text-[#55DDF2]">
          {t(UI_TEXT.characterScreen.dragHint, language)}
        </p>
      </div>

      {/* Bottom Selection Dock keeping center 3D characters clear */}
      <div className="mx-auto w-full max-w-4xl pointer-events-auto">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Alma Card */}
          <button
            type="button"
            onClick={() => onSelectCharacter('alma')}
            className={`text-start rounded-2xl border p-5 transition-all cursor-pointer ${
              selectedCharacter === 'alma'
                ? 'border-[#E78CB5] bg-[#172D4B]/95 shadow-[0_12px_36px_rgba(231,140,181,0.28)]'
                : 'border-[#9C78D3]/30 bg-[#172D4B]/88 hover:border-[#E78CB5]/60'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#E78CB5]">
                  {t(UI_TEXT.characterScreen.alma.name, language)}
                </h2>
                <p className="text-xs font-medium text-[#FFF0D8]/75">
                  {t(UI_TEXT.characterScreen.alma.role, language)}
                </p>
              </div>
              {selectedCharacter === 'alma' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#32B8B5]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_TEXT.characterScreen.selectedLabel, language)}</span>
                </span>
              )}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FFF0D8]/90">
              {t(UI_TEXT.characterScreen.alma.personality, language)}
            </p>
            <p className="mt-2 text-xs text-[#E78CB5]/90">
              {t(UI_TEXT.characterScreen.alma.outfit, language)}
            </p>
          </button>

          {/* Yasser Card */}
          <button
            type="button"
            onClick={() => onSelectCharacter('yasser')}
            className={`text-start rounded-2xl border p-5 transition-all cursor-pointer ${
              selectedCharacter === 'yasser'
                ? 'border-[#55DDF2] bg-[#172D4B]/95 shadow-[0_12px_36px_rgba(85,221,242,0.28)]'
                : 'border-[#9C78D3]/30 bg-[#172D4B]/88 hover:border-[#55DDF2]/60'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#55DDF2]">
                  {t(UI_TEXT.characterScreen.yasser.name, language)}
                </h2>
                <p className="text-xs font-medium text-[#FFF0D8]/75">
                  {t(UI_TEXT.characterScreen.yasser.role, language)}
                </p>
              </div>
              {selectedCharacter === 'yasser' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#32B8B5]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_TEXT.characterScreen.selectedLabel, language)}</span>
                </span>
              )}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FFF0D8]/90">
              {t(UI_TEXT.characterScreen.yasser.personality, language)}
            </p>
            <p className="mt-2 text-xs text-[#F6BD68]/90">
              {t(UI_TEXT.characterScreen.yasser.outfit, language)}
            </p>
          </button>
        </div>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-2 rounded-xl bg-[#55DDF2] px-8 py-3.5 text-sm font-bold text-[#101F38] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#32B8B5] cursor-pointer"
          >
            <span>{t(UI_TEXT.characterScreen.continueBtn, language)}</span>
            <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
