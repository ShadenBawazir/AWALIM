import React from 'react';
import { ArrowRight, Gift, Heart, RotateCcw, Sparkles, Star } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { Language, LevelChoice, LevelDefinition, StoryPace } from '../../types/game';
import { VoiceStatus } from '../../utils/voicePlayer';
import { DialogueControlsBar } from '../DialogueControlsBar';

interface ConsequenceScreenProps {
  language: Language;
  level: LevelDefinition;
  choice: LevelChoice;
  beatIndex: number;
  voiceStatus: VoiceStatus;
  voiceProgress: number;
  voiceEnabled: boolean;
  storyPace: StoryPace;
  onAdvanceBeat: () => void;
  onSkipToSummary: () => void;
  onRetryChoice: () => void;
  onContinueToMission: () => void;
  onTogglePlayPause: () => void;
  onReplayVoice: () => void;
  onCyclePace: () => void;
  onToggleVoiceEnabled: () => void;
}

export const ConsequenceScreen: React.FC<ConsequenceScreenProps> = ({
  language,
  level,
  choice,
  beatIndex,
  voiceStatus,
  voiceProgress,
  voiceEnabled,
  storyPace,
  onAdvanceBeat,
  onSkipToSummary,
  onRetryChoice,
  onContinueToMission,
  onTogglePlayPause,
  onReplayVoice,
  onCyclePace,
  onToggleVoiceEnabled,
}) => {
  const isPlayingBeats = beatIndex < choice.storyBeats.length;
  const currentBeat = isPlayingBeats ? choice.storyBeats[beatIndex] : null;

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-end px-4 py-6 md:px-8 pointer-events-none">
      <div className="mx-auto w-full max-w-4xl pointer-events-auto">
        {isPlayingBeats && currentBeat ? (
          <DialogueControlsBar
            language={language}
            speakerName={`${t(UI_TEXT.consequenceScreen.title, language)} · ${t(currentBeat.speakerName, language)}`}
            voiceRole={currentBeat.voiceRole ?? 'narrator'}
            text={t(currentBeat.text, language)}
            voiceStatus={voiceStatus}
            voiceProgress={voiceProgress}
            voiceEnabled={voiceEnabled}
            pace={storyPace}
            stepCounter={`${beatIndex + 1} / ${choice.storyBeats.length}`}
            continueLabel={t(UI_TEXT.consequenceScreen.nextSceneBtn, language)}
            onTogglePlayPause={onTogglePlayPause}
            onReplay={onReplayVoice}
            onSkip={onSkipToSummary}
            onContinue={onAdvanceBeat}
            onCyclePace={onCyclePace}
            onToggleVoiceEnabled={onToggleVoiceEnabled}
          />
        ) : (
          <div className="rounded-2xl border border-[#55DDF2]/40 bg-[#172D4B]/94 p-6 shadow-[0_24px_60px_rgba(6,14,28,0.88)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0D8]/10 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#E78CB5]">
                  {t(level.chapterLabel, language)} · {t(level.title, language)}
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold text-[#55DDF2]">
                  {t(choice.intentionTag, language)}
                </h1>
              </div>

              <div className="flex items-center gap-1.5 rounded-xl border border-[#F6BD68]/45 bg-[#101F38]/85 px-4 py-2 text-sm font-bold text-[#F6BD68] tabular-nums">
                <Star className="h-4 w-4 fill-[#F6BD68]" aria-hidden="true" />
                <span>
                  +{choice.starsAwarded} {t(UI_TEXT.consequenceScreen.starsEarnedLabel, language)}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#32B8B5]/40 bg-[#101F38]/85 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#32B8B5]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_TEXT.consequenceScreen.worldChangedTitle, language)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#FFF0D8]/95">
                  {t(choice.worldTransformation, language)}
                </p>
              </div>

              <div className="rounded-xl border border-[#9C78D3]/40 bg-[#101F38]/85 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E78CB5]">
                  <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_TEXT.consequenceScreen.feelingReflectionTitle, language)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#FFF0D8]/95">
                  {t(choice.emotionalReflection, language)}
                </p>
              </div>
            </div>

            {choice.magicalItem && (
              <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-[#F6BD68]/55 bg-[#25466B]/85 p-4">
                <Gift className="h-7 w-7 shrink-0 text-[#F6BD68]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#F6BD68]">
                    {t(UI_TEXT.consequenceScreen.itemCollectedTitle, language)}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#FFF0D8]">
                    {t(choice.magicalItem.name, language)}
                  </p>
                  <p className="text-xs text-[#FFF0D8]/85">
                    {t(choice.magicalItem.description, language)}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onRetryChoice}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#9C78D3]/60 bg-[#25466B] px-5 py-3 text-sm font-semibold text-[#FFF0D8] transition-colors hover:border-[#55DDF2] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-[#9C78D3]" aria-hidden="true" />
                <span>{t(UI_TEXT.consequenceScreen.tryAnotherBtn, language)}</span>
              </button>

              <button
                type="button"
                onClick={onContinueToMission}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#55DDF2] px-6 py-3 text-sm font-bold text-[#101F38] transition-colors hover:bg-[#32B8B5] cursor-pointer"
              >
                <span>{t(UI_TEXT.consequenceScreen.continueMissionBtn, language)}</span>
                <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
