import React from 'react';
import { Compass, Globe, ShieldCheck, Users, Volume2 } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { Language, StoryPace } from '../../types/game';
import { VoiceStatus } from '../../utils/voicePlayer';
import { DialogueControlsBar } from '../DialogueControlsBar';

interface WelcomeScreenProps {
  language: Language;
  introNarrating: boolean;
  introText: string;
  voiceStatus: VoiceStatus;
  voiceProgress: number;
  voiceEnabled: boolean;
  storyPace: StoryPace;
  onStartAdventure: () => void;
  onChooseCharacter: () => void;
  onSelectLanguage: () => void;
  onParentInfo: () => void;
  onListenIntro: () => void;
  onDismissIntro: () => void;
  onTogglePlayPause: () => void;
  onReplayVoice: () => void;
  onCyclePace: () => void;
  onToggleVoiceEnabled: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  language,
  introNarrating,
  introText,
  voiceStatus,
  voiceProgress,
  voiceEnabled,
  storyPace,
  onStartAdventure,
  onChooseCharacter,
  onSelectLanguage,
  onParentInfo,
  onListenIntro,
  onDismissIntro,
  onTogglePlayPause,
  onReplayVoice,
  onCyclePace,
  onToggleVoiceEnabled,
}) => {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-between px-6 py-8 md:px-12 md:py-10 pointer-events-none">
      {/* Top Hero Title Area (floating gracefully above the 3D portal & Alma/Yasser) */}
      <div className="mx-auto max-w-2xl text-center pointer-events-auto">
        <p className="text-sm font-medium tracking-wide text-[#F6BD68]">
          {t(UI_TEXT.portalDiscovery, language)}
        </p>
        <h1
          className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#FFF0D8] sm:text-5xl md:text-6xl"
          style={{ textWrap: 'balance', textShadow: '0 6px 28px rgba(16, 31, 56, 0.9)' }}
        >
          <span className="text-[#55DDF2]">{t(UI_TEXT.brandTitle, language)}</span>
          <span className="mx-3 text-[#9C78D3]" aria-hidden="true">|</span>
          <span>{language === 'en' ? 'عوالم' : 'AWALIM'}</span>
        </h1>
        <p
          className="mt-3 font-display text-xl font-semibold text-[#F6BD68] sm:text-2xl"
          style={{ textShadow: '0 4px 18px rgba(16, 31, 56, 0.95)' }}
        >
          “{t(UI_TEXT.tagline, language)}”
        </p>

        {!introNarrating && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={onListenIntro}
              className="inline-flex items-center gap-2 rounded-xl border border-[#F6BD68]/55 bg-[#172D4B]/90 px-4 py-2 text-xs font-semibold text-[#F6BD68] shadow-lg transition-colors hover:bg-[#25466B] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_TEXT.welcomeActions.listenIntro, language)}</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Action Console or Storyteller Narration Bar */}
      <div className="mx-auto w-full max-w-4xl space-y-3 pointer-events-auto">
        {introNarrating ? (
          <DialogueControlsBar
            language={language}
            speakerName={t(UI_TEXT.storyScreen.narratorLabel, language)}
            voiceRole="narrator"
            text={introText}
            voiceStatus={voiceStatus}
            voiceProgress={voiceProgress}
            voiceEnabled={voiceEnabled}
            pace={storyPace}
            continueLabel={t(UI_TEXT.welcomeActions.startAdventure, language)}
            onTogglePlayPause={onTogglePlayPause}
            onReplay={onReplayVoice}
            onSkip={onDismissIntro}
            onContinue={onStartAdventure}
            onCyclePace={onCyclePace}
            onToggleVoiceEnabled={onToggleVoiceEnabled}
          />
        ) : (
          <div className="mx-auto w-full max-w-3xl rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/92 p-6 shadow-[0_24px_60px_rgba(6,14,28,0.8)]">
            <p className="text-center text-base font-medium text-[#FFF0D8] sm:text-lg">
              {t(UI_TEXT.welcomeSub, language)}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <button
                type="button"
                onClick={onStartAdventure}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#55DDF2] px-5 py-3.5 text-sm font-bold text-[#101F38] shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#32B8B5] whitespace-nowrap cursor-pointer"
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(UI_TEXT.welcomeActions.startAdventure, language)}</span>
              </button>

              <button
                type="button"
                onClick={onChooseCharacter}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E78CB5]/50 bg-[#25466B] px-4 py-3.5 text-sm font-semibold text-[#FFF0D8] transition-colors hover:border-[#E78CB5] hover:bg-[#25466B]/80 whitespace-nowrap cursor-pointer"
              >
                <Users className="h-4 w-4 shrink-0 text-[#E78CB5]" aria-hidden="true" />
                <span>{t(UI_TEXT.welcomeActions.chooseCharacter, language)}</span>
              </button>

              <button
                type="button"
                onClick={onSelectLanguage}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#9C78D3]/50 bg-[#25466B] px-4 py-3.5 text-sm font-semibold text-[#FFF0D8] transition-colors hover:border-[#9C78D3] hover:bg-[#25466B]/80 whitespace-nowrap cursor-pointer"
              >
                <Globe className="h-4 w-4 shrink-0 text-[#9C78D3]" aria-hidden="true" />
                <span>{t(UI_TEXT.welcomeActions.selectLanguage, language)}</span>
              </button>

              <button
                type="button"
                onClick={onParentInfo}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F6BD68]/40 bg-[#101F38]/90 px-4 py-3.5 text-sm font-semibold text-[#FFF0D8] transition-colors hover:border-[#F6BD68] hover:bg-[#25466B] whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F6BD68]" aria-hidden="true" />
                <span>{t(UI_TEXT.welcomeActions.parentInfo, language)}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
