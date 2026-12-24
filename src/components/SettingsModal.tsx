import React from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { t, UI_TEXT } from '../data/translations';
import { AgeGroup, CharacterId, Language, StoryPace } from '../types/game';

interface SettingsModalProps {
  open: boolean;
  language: Language;
  ageGroup: AgeGroup;
  character: CharacterId;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  storyPace: StoryPace;
  onClose: () => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeAgeGroup: (age: AgeGroup) => void;
  onChangeCharacter: (char: CharacterId) => void;
  onToggleSound: () => void;
  onToggleVoice: () => void;
  onChangePace: (pace: StoryPace) => void;
}

const PACE_OPTIONS: Array<{ value: StoryPace; labelKey: 'paceSlow' | 'paceNormal' | 'paceFast' }> = [
  { value: 0.85, labelKey: 'paceSlow' },
  { value: 1, labelKey: 'paceNormal' },
  { value: 1.2, labelKey: 'paceFast' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  language,
  ageGroup,
  character,
  soundEnabled,
  voiceEnabled,
  storyPace,
  onClose,
  onChangeLanguage,
  onChangeAgeGroup,
  onChangeCharacter,
  onToggleSound,
  onToggleVoice,
  onChangePace,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101F38]/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI_TEXT.nav.settings, language)}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B] p-6 shadow-[0_24px_60px_rgba(6,14,28,0.85)]">
        <div className="flex items-center justify-between border-b border-[#FFF0D8]/10 pb-4">
          <h2 className="font-display text-xl font-bold text-[#55DDF2]">
            {t(UI_TEXT.nav.settings, language)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_TEXT.worldsScreen.close, language)}
            className="rounded-lg p-2 text-[#FFF0D8]/80 transition-colors hover:bg-[#25466B] hover:text-[#FFF0D8] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Language */}
          <div>
            <p className="mb-2 text-sm font-semibold text-[#FFF0D8]">
              {t(UI_TEXT.setupScreen.languageLabel, language)}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'border-[#55DDF2] bg-[#25466B] text-[#55DDF2]'
                    : 'border-[#FFF0D8]/15 bg-[#101F38]/70 text-[#FFF0D8]/80 hover:border-[#55DDF2]/50'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('ar')}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  language === 'ar'
                    ? 'border-[#55DDF2] bg-[#25466B] text-[#55DDF2]'
                    : 'border-[#FFF0D8]/15 bg-[#101F38]/70 text-[#FFF0D8]/80 hover:border-[#55DDF2]/50'
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          {/* Age Group */}
          <div>
            <p className="mb-2 text-sm font-semibold text-[#FFF0D8]">
              {t(UI_TEXT.setupScreen.ageLabel, language)}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeAgeGroup('7-10')}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  ageGroup === '7-10'
                    ? 'border-[#F6BD68] bg-[#25466B] text-[#F6BD68]'
                    : 'border-[#FFF0D8]/15 bg-[#101F38]/70 text-[#FFF0D8]/80 hover:border-[#F6BD68]/50'
                }`}
              >
                {t(UI_TEXT.setupScreen.age710Title, language)}
              </button>
              <button
                type="button"
                onClick={() => onChangeAgeGroup('11-15')}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  ageGroup === '11-15'
                    ? 'border-[#F6BD68] bg-[#25466B] text-[#F6BD68]'
                    : 'border-[#FFF0D8]/15 bg-[#101F38]/70 text-[#FFF0D8]/80 hover:border-[#F6BD68]/50'
                }`}
              >
                {t(UI_TEXT.setupScreen.age1115Title, language)}
              </button>
            </div>
          </div>

          {/* Explorer */}
          <div>
            <p className="mb-2 text-sm font-semibold text-[#FFF0D8]">
              {t(UI_TEXT.characterScreen.title, language)}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeCharacter('alma')}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  character === 'alma'
                    ? 'border-[#E78CB5] bg-[#25466B] text-[#E78CB5]'
                    : 'border-[#FFF0D8]/15 bg-[#101F38]/70 text-[#FFF0D8]/80 hover:border-[#E78CB5]/50'
                }`}
              >
                {t(UI_TEXT.characterScreen.alma.name, language)}
              </button>
              <button
                type="button"
                onClick={() => onChangeCharacter('yasser')}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  character === 'yasser'
                    ? 'border-[#55DDF2] bg-[#25466B] text-[#55DDF2]'
                    : 'border-[#FFF0D8]/15 bg-[#101F38]/70 text-[#FFF0D8]/80 hover:border-[#55DDF2]/50'
                }`}
              >
                {t(UI_TEXT.characterScreen.yasser.name, language)}
              </button>
            </div>
          </div>

          {/* Voice Acting & Story Pace */}
          <div className="space-y-3 rounded-xl border border-[#55DDF2]/20 bg-[#101F38]/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#FFF0D8]">
                {t(UI_TEXT.voiceControls.voiceNarration, language)}
              </span>
              <button
                type="button"
                onClick={onToggleVoice}
                className="inline-flex items-center gap-2 rounded-lg bg-[#25466B] px-3.5 py-2 text-xs font-semibold text-[#55DDF2] hover:bg-[#32B8B5]/25 cursor-pointer"
              >
                {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                <span>
                  {voiceEnabled
                    ? t(UI_TEXT.voiceControls.voiceOn, language)
                    : t(UI_TEXT.voiceControls.voiceMuted, language)}
                </span>
              </button>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#FFF0D8]/75">
                {t(UI_TEXT.voiceControls.paceLabel, language)}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {PACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangePace(opt.value)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                      storyPace === opt.value
                        ? 'border-[#F6BD68] bg-[#25466B] text-[#F6BD68]'
                        : 'border-[#FFF0D8]/15 bg-[#101F38] text-[#FFF0D8]/80 hover:border-[#F6BD68]/50'
                    }`}
                  >
                    {opt.value}x · {t(UI_TEXT.voiceControls[opt.labelKey], language)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sound Chimes */}
          <div className="flex items-center justify-between rounded-xl border border-[#FFF0D8]/10 bg-[#101F38]/70 px-4 py-3">
            <span className="text-sm font-semibold text-[#FFF0D8]">
              {t(UI_TEXT.setupScreen.soundLabel, language)}
            </span>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-2 rounded-lg bg-[#25466B] px-3.5 py-2 text-xs font-semibold text-[#55DDF2] hover:bg-[#32B8B5]/25 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span>{soundEnabled ? t(UI_TEXT.setupScreen.soundOn, language) : t(UI_TEXT.setupScreen.soundOff, language)}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#55DDF2] px-6 py-2.5 text-sm font-bold text-[#101F38] transition-colors hover:bg-[#32B8B5] cursor-pointer"
          >
            {t(UI_TEXT.worldsScreen.close, language)}
          </button>
        </div>
      </div>
    </div>
  );
};
