import React from 'react';
import {
  ArrowRight,
  FastForward,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { t, UI_TEXT } from '../data/translations';
import { Language, StoryPace, VoiceRole } from '../types/game';
import { VoiceStatus } from '../utils/voicePlayer';

interface DialogueControlsBarProps {
  language: Language;
  speakerName: string;
  voiceRole: VoiceRole;
  text: string;
  voiceStatus: VoiceStatus;
  voiceProgress: number;
  voiceEnabled: boolean;
  pace: StoryPace;
  stepCounter?: string;
  continueLabel: string;
  onTogglePlayPause: () => void;
  onReplay: () => void;
  onSkip: () => void;
  onContinue: () => void;
  onCyclePace: () => void;
  onToggleVoiceEnabled: () => void;
}

const ROLE_STYLES: Record<VoiceRole, { badgeBg: string; border: string; nameColor: string; initial: string }> = {
  narrator: {
    badgeBg: 'bg-[#F6BD68]',
    border: 'border-[#F6BD68]/50',
    nameColor: 'text-[#F6BD68]',
    initial: '✦',
  },
  alma: {
    badgeBg: 'bg-[#E78CB5]',
    border: 'border-[#E78CB5]/55',
    nameColor: 'text-[#E78CB5]',
    initial: 'A',
  },
  yasser: {
    badgeBg: 'bg-[#55DDF2]',
    border: 'border-[#55DDF2]/55',
    nameColor: 'text-[#55DDF2]',
    initial: 'Y',
  },
  girl_npc: {
    badgeBg: 'bg-[#9C78D3]',
    border: 'border-[#9C78D3]/55',
    nameColor: 'text-[#E78CB5]',
    initial: '★',
  },
  boy_npc: {
    badgeBg: 'bg-[#32B8B5]',
    border: 'border-[#32B8B5]/55',
    nameColor: 'text-[#55DDF2]',
    initial: '★',
  },
  elder: {
    badgeBg: 'bg-[#F6BD68]',
    border: 'border-[#F6BD68]/55',
    nameColor: 'text-[#F6BD68]',
    initial: '☾',
  },
};

export const DialogueControlsBar: React.FC<DialogueControlsBarProps> = ({
  language,
  speakerName,
  voiceRole,
  text,
  voiceStatus,
  voiceProgress,
  voiceEnabled,
  pace,
  stepCounter,
  continueLabel,
  onTogglePlayPause,
  onReplay,
  onSkip,
  onContinue,
  onCyclePace,
  onToggleVoiceEnabled,
}) => {
  const style = ROLE_STYLES[voiceRole];
  const words = text.split(/\s+/).filter(Boolean);
  const activeWordLimit =
    voiceStatus === 'ended'
      ? words.length
      : Math.max(1, Math.ceil(voiceProgress * words.length));

  const paceText =
    pace === 0.85
      ? t(UI_TEXT.voiceControls.paceSlow, language)
      : pace === 1.2
      ? t(UI_TEXT.voiceControls.paceFast, language)
      : t(UI_TEXT.voiceControls.paceNormal, language);

  return (
    <div
      className={`mx-auto w-full max-w-4xl rounded-2xl border ${style.border} bg-[#172D4B]/95 p-4 shadow-[0_24px_60px_rgba(6,14,28,0.9)] sm:p-5`}
    >
      {/* Top Speaker + Synchronized Subtitle Row */}
      <div className="flex items-start gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.badgeBg} font-display text-lg font-extrabold text-[#101F38] shadow-md`}
          aria-hidden="true"
        >
          {style.initial}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className={style.nameColor}>{speakerName}</span>
              {voiceStatus === 'playing' && (
                <span className="text-[#32B8B5]">
                  · {t(UI_TEXT.voiceControls.speakingNow, language)}
                </span>
              )}
              {voiceStatus === 'paused' && (
                <span className="text-[#F6BD68]">
                  · {t(UI_TEXT.voiceControls.pausedNow, language)}
                </span>
              )}
            </div>
            {stepCounter && (
              <span className="text-xs text-[#FFF0D8]/60 tabular-nums">{stepCounter}</span>
            )}
          </div>

          {/* Synchronized Subtitle Text */}
          <p className="mt-1.5 text-base font-medium leading-relaxed sm:text-lg">
            {words.map((word, idx) => {
              const spoken = idx < activeWordLimit;
              return (
                <span
                  key={idx}
                  className={`transition-colors duration-150 ${
                    spoken ? 'text-[#FFF0D8]' : 'text-[#FFF0D8]/55'
                  }`}
                >
                  {word}{' '}
                </span>
              );
            })}
          </p>
        </div>
      </div>

      {/* Subtle Voice Progress Line */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#101F38]">
        <div
          className="h-full rounded-full bg-[#55DDF2] transition-all duration-100"
          style={{ width: `${Math.round(voiceProgress * 100)}%` }}
        />
      </div>

      {/* Player Voice & Story Pace Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlayPause}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#55DDF2]/40 bg-[#101F38]/85 px-3.5 py-2 text-xs font-semibold text-[#55DDF2] hover:bg-[#25466B] cursor-pointer"
          >
            {voiceStatus === 'playing' ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_TEXT.voiceControls.pause, language)}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {voiceStatus === 'paused'
                    ? t(UI_TEXT.voiceControls.resume, language)
                    : t(UI_TEXT.voiceControls.play, language)}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#9C78D3]/45 bg-[#101F38]/85 px-3 py-2 text-xs font-semibold text-[#FFF0D8] hover:border-[#55DDF2] hover:bg-[#25466B] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#9C78D3]" aria-hidden="true" />
            <span>{t(UI_TEXT.voiceControls.replay, language)}</span>
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFF0D8]/15 bg-[#101F38]/85 px-3 py-2 text-xs font-semibold text-[#FFF0D8]/85 hover:border-[#F6BD68] hover:text-[#F6BD68] cursor-pointer"
          >
            <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_TEXT.voiceControls.skip, language)}</span>
          </button>

          <button
            type="button"
            onClick={onCyclePace}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F6BD68]/35 bg-[#101F38]/85 px-3 py-2 text-xs font-semibold text-[#F6BD68] hover:bg-[#25466B] cursor-pointer tabular-nums"
          >
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t(UI_TEXT.voiceControls.paceLabel, language)}: {pace}x ({paceText})
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleVoiceEnabled}
            aria-label={t(UI_TEXT.voiceControls.voiceNarration, language)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFF0D8]/15 bg-[#101F38]/85 px-2.5 py-2 text-xs font-semibold text-[#FFF0D8]/85 hover:border-[#55DDF2] cursor-pointer"
          >
            {voiceEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#32B8B5]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#E78CB5]" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-2 rounded-xl bg-[#55DDF2] px-5 py-2.5 text-xs font-bold text-[#101F38] shadow-md transition-colors hover:bg-[#32B8B5] cursor-pointer sm:text-sm"
        >
          <span>{continueLabel}</span>
          <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
