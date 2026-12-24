import React from 'react';
import { Award, CheckCircle2, Crown, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { Language, LevelDefinition, MissionRecommendation } from '../../types/game';

interface MissionScreenProps {
  language: Language;
  level: LevelDefinition;
  recommendation: MissionRecommendation | null;
  loading: boolean;
  missionAccepted: boolean;
  missionCompleted: boolean;
  allLevelsDone: boolean;
  onAcceptMission: () => void;
  onCompleteMissionToday: () => void;
  onReturnIsland: () => void;
  onViewProgress: () => void;
}

export const MissionScreen: React.FC<MissionScreenProps> = ({
  language,
  level,
  recommendation,
  loading,
  missionAccepted,
  missionCompleted,
  allLevelsDone,
  onAcceptMission,
  onCompleteMissionToday,
  onReturnIsland,
  onViewProgress,
}) => {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-end px-4 py-5 md:px-8 pointer-events-none">
      <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[#F6BD68]/45 bg-[#172D4B]/94 p-5 shadow-[0_24px_60px_rgba(6,14,28,0.88)] sm:p-6 pointer-events-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFF0D8]/10 pb-3">
          <div>
            <p className="text-xs font-semibold text-[#F6BD68]">
              {t(level.chapterLabel, language)} · {t(level.objective, language)}
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-bold text-[#55DDF2]">
              {t(UI_TEXT.missionScreen.title, language)}
            </h1>
          </div>

          {recommendation && (
            <span className="rounded-lg border border-[#F6BD68]/35 bg-[#101F38]/80 px-3 py-1 text-xs font-medium text-[#F6BD68]">
              {recommendation.source === 'gemini'
                ? t(UI_TEXT.missionScreen.aiSourceLive, language)
                : t(UI_TEXT.missionScreen.aiSourceSim, language)}
            </span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Core Level Mission */}
          <div className="flex flex-col justify-between rounded-xl border border-[#55DDF2]/35 bg-[#101F38]/85 p-4">
            <div>
              <p className="text-xs font-bold text-[#55DDF2]">
                {t(UI_TEXT.missionScreen.coreMissionLabel, language)}
              </p>
              <p className="mt-1.5 font-display text-base font-semibold leading-snug text-[#FFF0D8]">
                “{t(level.coreMission, language)}”
              </p>
            </div>

            {allLevelsDone && (
              <div className="mt-3 flex items-center gap-3 rounded-lg border border-[#F6BD68]/60 bg-[#25466B]/85 p-3">
                <Crown className="h-6 w-6 shrink-0 text-[#F6BD68]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#F6BD68]">
                    {t(UI_TEXT.missionScreen.worldCompleteTitle, language)}
                  </h3>
                  <p className="text-xs leading-snug text-[#FFF0D8]/90">
                    {t(UI_TEXT.missionScreen.worldCompleteDesc, language)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Personalized Age-Appropriate Recommendation */}
          <div className="rounded-xl border border-[#9C78D3]/45 bg-[#25466B]/85 p-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E78CB5]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_TEXT.missionScreen.personalizedLabel, language)}</span>
            </span>

            {loading ? (
              <p className="mt-2 text-sm text-[#FFF0D8]/80">
                {t(UI_TEXT.missionScreen.loadingText, language)}
              </p>
            ) : recommendation ? (
              <div className="mt-2">
                <h2 className="font-display text-lg font-bold text-[#FFF0D8]">
                  {t(recommendation.mission.title, language)}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#FFF0D8]/90 sm:text-sm">
                  {t(recommendation.mission.description, language)}
                </p>
                <p className="mt-2 text-xs text-[#55DDF2]">
                  {t(recommendation.personalNote, language)}
                </p>
                <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#32B8B5]/35 bg-[#101F38]/75 px-3 py-2 text-xs text-[#32B8B5]">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">{t(UI_TEXT.missionScreen.safetyReminder, language)}:</strong>{' '}
                    {t(recommendation.mission.safetyTip, language)}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 space-y-2.5">
          {!missionAccepted && !missionCompleted && (
            <button
              type="button"
              onClick={onAcceptMission}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F6BD68] px-6 py-3 text-sm font-bold text-[#101F38] transition-colors hover:bg-[#55DDF2] cursor-pointer"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_TEXT.missionScreen.acceptBtn, language)}</span>
            </button>
          )}

          {missionAccepted && !missionCompleted && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#32B8B5] sm:text-sm">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_TEXT.missionScreen.acceptedFeedback, language)}</span>
              </div>
              <button
                type="button"
                onClick={onCompleteMissionToday}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F6BD68] bg-[#25466B] px-5 py-2.5 text-sm font-bold text-[#F6BD68] transition-colors hover:bg-[#F6BD68] hover:text-[#101F38] cursor-pointer"
              >
                <Star className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_TEXT.missionScreen.completedTodayBtn, language)}</span>
              </button>
            </div>
          )}

          {missionCompleted && (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-[#32B8B5] bg-[#101F38]/80 py-2.5 text-xs font-bold text-[#32B8B5] sm:text-sm">
              <Star className="h-4 w-4 fill-[#F6BD68] text-[#F6BD68]" aria-hidden="true" />
              <span>{t(UI_TEXT.missionScreen.acceptedFeedback, language)}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={onReturnIsland}
              className="rounded-xl border border-[#55DDF2]/50 bg-[#25466B] px-5 py-2.5 text-sm font-semibold text-[#FFF0D8] transition-colors hover:border-[#55DDF2] cursor-pointer"
            >
              {t(UI_TEXT.missionScreen.returnIslandBtn, language)}
            </button>
            <button
              type="button"
              onClick={onViewProgress}
              className="rounded-xl border border-[#9C78D3]/50 bg-[#101F38]/85 px-5 py-2.5 text-sm font-semibold text-[#FFF0D8] transition-colors hover:border-[#9C78D3] cursor-pointer"
            >
              {t(UI_TEXT.missionScreen.viewProgressBtn, language)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
