import React from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { CharacterId, ChoiceKey, Language, LevelDefinition, StoryBeat, StoryPace } from '../../types/game';
import { VoiceStatus } from '../../utils/voicePlayer';
import { DialogueControlsBar } from '../DialogueControlsBar';

interface StoryScreenProps {
  language: Language;
  character: CharacterId;
  level: LevelDefinition;
  beatIndex: number;
  openingBeats: StoryBeat[];
  activeHotspotId: string | null;
  checkedHotspots: string[];
  voiceStatus: VoiceStatus;
  voiceProgress: number;
  voiceEnabled: boolean;
  storyPace: StoryPace;
  onAdvanceBeat: () => void;
  onSkipToExplore: () => void;
  onSelectHotspot: (id: string) => void;
  onDismissHotspot: () => void;
  onSelectChoice: (choice: ChoiceKey) => void;
  onBackToIsland: () => void;
  onTogglePlayPause: () => void;
  onReplayVoice: () => void;
  onCyclePace: () => void;
  onToggleVoiceEnabled: () => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({
  language,
  level,
  beatIndex,
  openingBeats,
  activeHotspotId,
  checkedHotspots,
  voiceStatus,
  voiceProgress,
  voiceEnabled,
  storyPace,
  onAdvanceBeat,
  onSkipToExplore,
  onSelectHotspot,
  onDismissHotspot,
  onSelectChoice,
  onBackToIsland,
  onTogglePlayPause,
  onReplayVoice,
  onCyclePace,
  onToggleVoiceEnabled,
}) => {
  const isInOpeningCinema = beatIndex < openingBeats.length;
  const currentBeat = isInOpeningCinema ? openingBeats[beatIndex] : null;
  const activeHotspot = activeHotspotId
    ? level.hotspots.find((h) => h.id === activeHotspotId)
    : null;

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-between px-4 py-4 md:px-8 md:py-6 pointer-events-none">
      {/* Top Compact Chapter Header */}
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 pointer-events-auto">
        <div className="rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/92 px-4 py-2.5 shadow-lg">
          <p className="text-xs font-semibold text-[#E78CB5]">
            {t(level.chapterLabel, language)} · {t(level.locationName, language)}
          </p>
          <h1 className="font-display text-xl font-bold text-[#55DDF2]">
            {t(level.title, language)}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {!isInOpeningCinema && (
            <span className="rounded-xl border border-[#F6BD68]/35 bg-[#172D4B]/90 px-3.5 py-2 text-xs font-semibold text-[#F6BD68] tabular-nums">
              {t(UI_TEXT.storyScreen.cluesChecked, language)}: {checkedHotspots.length}/
              {level.hotspots.length}
            </span>
          )}
          <button
            type="button"
            onClick={onBackToIsland}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#9C78D3]/50 bg-[#172D4B]/92 px-4 py-2 text-xs font-semibold text-[#FFF0D8] hover:bg-[#25466B] cursor-pointer"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${language === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>{t(UI_TEXT.storyScreen.backToIsland, language)}</span>
          </button>
        </div>
      </div>

      {/* Bottom Movie-Style Dialogue & Interactive Controls (center 3D scene stays open!) */}
      <div className="mx-auto w-full max-w-4xl space-y-3 pointer-events-auto">
        {isInOpeningCinema && currentBeat ? (
          <DialogueControlsBar
            language={language}
            speakerName={t(currentBeat.speakerName, language)}
            voiceRole={currentBeat.voiceRole ?? 'narrator'}
            text={t(currentBeat.text, language)}
            voiceStatus={voiceStatus}
            voiceProgress={voiceProgress}
            voiceEnabled={voiceEnabled}
            pace={storyPace}
            stepCounter={`${beatIndex + 1} / ${openingBeats.length}`}
            continueLabel={t(UI_TEXT.storyScreen.nextBeat, language)}
            onTogglePlayPause={onTogglePlayPause}
            onReplay={onReplayVoice}
            onSkip={onSkipToExplore}
            onContinue={onAdvanceBeat}
            onCyclePace={onCyclePace}
            onToggleVoiceEnabled={onToggleVoiceEnabled}
          />
        ) : (
          <>
            {/* Interactive Resident Speech Bubble & Voice Controls when conversing in 3D */}
            {activeHotspot && (
              <DialogueControlsBar
                language={language}
                speakerName={t(activeHotspot.speaker, language)}
                voiceRole={activeHotspot.voiceRole}
                text={t(activeHotspot.dialogue, language)}
                voiceStatus={voiceStatus}
                voiceProgress={voiceProgress}
                voiceEnabled={voiceEnabled}
                pace={storyPace}
                continueLabel={t(UI_TEXT.voiceControls.nextScene, language)}
                onTogglePlayPause={onTogglePlayPause}
                onReplay={onReplayVoice}
                onSkip={onDismissHotspot}
                onContinue={onDismissHotspot}
                onCyclePace={onCyclePace}
                onToggleVoiceEnabled={onToggleVoiceEnabled}
              />
            )}

            {/* Resident Exploration Chips + Story Decision Moment */}
            <div className="rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/94 p-4 shadow-[0_24px_60px_rgba(6,14,28,0.88)] sm:p-5">
              <div>
                <p className="text-xs font-medium text-[#FFF0D8]/80">
                  {t(UI_TEXT.storyScreen.exploreResidentsPrompt, language)}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {level.hotspots.map((spot) => {
                    const checked = checkedHotspots.includes(spot.id);
                    const isActive = activeHotspotId === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => onSelectHotspot(spot.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'border-[#F6BD68] bg-[#25466B] text-[#F6BD68]'
                            : checked
                            ? 'border-[#32B8B5]/60 bg-[#101F38]/85 text-[#32B8B5]'
                            : 'border-[#9C78D3]/50 bg-[#25466B]/75 text-[#FFF0D8] hover:border-[#55DDF2]'
                        }`}
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t(spot.label, language)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {!activeHotspot && (
                <div className="mt-4 border-t border-[#FFF0D8]/10 pt-4">
                  <p className="text-sm font-bold text-[#F6BD68]">
                    {t(level.momentPrompt, language)}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {level.choices.map((choice) => (
                      <button
                        key={choice.key}
                        type="button"
                        onClick={() => onSelectChoice(choice.key)}
                        className="flex flex-col justify-between text-start rounded-xl border border-[#55DDF2]/35 bg-[#101F38]/88 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#55DDF2] hover:bg-[#25466B] cursor-pointer"
                      >
                        <span className="text-sm font-medium leading-relaxed text-[#FFF0D8]">
                          {t(choice.actionLine, language)}
                        </span>
                        <span className="mt-2 text-xs font-semibold text-[#55DDF2]">
                          {t(choice.intentionTag, language)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
