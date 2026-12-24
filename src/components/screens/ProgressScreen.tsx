import React, { useState } from 'react';
import { Award, Compass, Crown, Gift, Lock, RotateCcw, Star } from 'lucide-react';
import { ISLAND_DISCOVERY_SPOTS, LEVELS } from '../../data/storyData';
import { t, UI_TEXT } from '../../data/translations';
import { GameProgress, LevelId } from '../../types/game';

interface ProgressScreenProps {
  progress: GameProgress;
  isLevelUnlocked: (levelId: LevelId) => boolean;
  onPlayLevel: (levelId: LevelId) => void;
  onResetProgress: () => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  progress,
  isLevelUnlocked,
  onPlayLevel,
  onResetProgress,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const lang = progress.language;

  const playableLevels = LEVELS.filter((l) => l.worldId !== 3);
  const playableSpots = ISLAND_DISCOVERY_SPOTS.filter((s) => s.worldId !== 3);

  const completedEntries = Object.values(progress.completedLevels).filter(
    (rec) => rec && rec.levelId <= 5
  );
  const restoredCount = completedEntries.filter((rec) => rec?.restored).length;
  const totalStars = completedEntries.reduce(
    (sum, rec) => sum + (rec?.starsEarned ?? 0) + (rec?.missionCompleted ? 1 : 0),
    0
  );
  const totalChapters = playableLevels.length;
  const worldDone = restoredCount === totalChapters;

  const badgeKeys = (Object.keys(UI_TEXT.badges) as Array<keyof typeof UI_TEXT.badges>).filter(
    (k) => k !== 'peacemaker' && k !== 'canopy_keeper'
  );
  const itemKeys = (
    Object.keys(UI_TEXT.magicalItems) as Array<keyof typeof UI_TEXT.magicalItems>
  ).filter((k) => k !== 'harmony_leaf' && k !== 'canopy_seed');

  const discoveredPlayableCount = playableSpots.filter((s) =>
    progress.discoveredSpots.includes(s.id)
  ).length;

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] items-start justify-center px-4 py-8 md:px-8">
      <div className="w-full max-w-5xl space-y-6 rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/94 p-6 shadow-[0_24px_60px_rgba(6,14,28,0.85)] sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#FFF0D8]/10 pb-5">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#55DDF2]">
              {t(UI_TEXT.progressScreen.title, lang)}
            </h1>
            <p className="mt-1.5 text-sm text-[#FFF0D8]/85">
              {t(UI_TEXT.progressScreen.subtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E78CB5]/45 bg-[#101F38]/85 px-4 py-2 text-xs font-semibold text-[#E78CB5] hover:border-[#E78CB5] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_TEXT.progressScreen.resetBtn, lang)}</span>
          </button>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-[#F6BD68]/35 bg-[#101F38]/85 p-4">
            <p className="text-xs text-[#FFF0D8]/75">{t(UI_TEXT.progressScreen.totalStars, lang)}</p>
            <p className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#F6BD68] tabular-nums">
              <Star className="h-5 w-5 fill-[#F6BD68]" aria-hidden="true" />
              <span>{totalStars}</span>
            </p>
          </div>

          <div className="rounded-xl border border-[#32B8B5]/35 bg-[#101F38]/85 p-4">
            <p className="text-xs text-[#FFF0D8]/75">{t(UI_TEXT.progressScreen.levelsCompleted, lang)}</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#32B8B5] tabular-nums">
              {restoredCount} / {totalChapters}
            </p>
          </div>

          <div className="rounded-xl border border-[#9C78D3]/35 bg-[#101F38]/85 p-4">
            <p className="text-xs text-[#FFF0D8]/75">{t(UI_TEXT.progressScreen.badgesEarned, lang)}</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#9C78D3] tabular-nums">
              {progress.unlockedBadges.filter((b) => (badgeKeys as readonly string[]).includes(b)).length} / {badgeKeys.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#55DDF2]/35 bg-[#101F38]/85 p-4">
            <p className="text-xs text-[#FFF0D8]/75">{t(UI_TEXT.progressScreen.discoveriesFound, lang)}</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#55DDF2] tabular-nums">
              {discoveredPlayableCount} / {playableSpots.length}
            </p>
          </div>
        </div>

        {/* Magical Keepsakes Collected */}
        <div>
          <h2 className="font-display text-lg font-bold text-[#F6BD68]">
            {t(UI_TEXT.progressScreen.satchelTitle, lang)}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {itemKeys.map((key) => {
              const collected = progress.collectedItems.includes(key);
              const item = UI_TEXT.magicalItems[key];
              return (
                <div
                  key={key}
                  className={`flex items-start gap-3 rounded-xl border p-4 ${
                    collected
                      ? 'border-[#F6BD68]/60 bg-[#25466B]/85'
                      : 'border-[#FFF0D8]/10 bg-[#101F38]/60 opacity-55'
                  }`}
                >
                  <Gift
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      collected ? 'text-[#F6BD68]' : 'text-[#FFF0D8]/40'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#FFF0D8]">{t(item.name, lang)}</p>
                    <p className="mt-0.5 text-xs text-[#FFF0D8]/80">{t(item.desc, lang)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* World Completion Reward */}
        <div
          className={`flex items-center gap-4 rounded-xl border p-4 ${
            worldDone
              ? 'border-[#F6BD68] bg-[#25466B]/90'
              : 'border-[#FFF0D8]/15 bg-[#101F38]/75'
          }`}
        >
          <Crown
            className={`h-8 w-8 shrink-0 ${worldDone ? 'text-[#F6BD68]' : 'text-[#FFF0D8]/40'}`}
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-bold text-[#F6BD68]">
              {t(UI_TEXT.progressScreen.worldRewardTitle, lang)}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#FFF0D8]">
              {worldDone
                ? t(UI_TEXT.progressScreen.worldRewardUnlocked, lang)
                : t(UI_TEXT.progressScreen.worldRewardLocked, lang)}
            </p>
          </div>
        </div>

        {/* Chapters Breakdown across Playable Worlds + Locked World 3 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {playableLevels.map((lvl) => {
            const rec = progress.completedLevels[lvl.id];
            const exploredCount = rec?.exploredChoices.length ?? 0;
            const unlocked = isLevelUnlocked(lvl.id);
            const worldName =
              lvl.worldId === 1
                ? UI_TEXT.worldsScreen.world1.shortName
                : UI_TEXT.worldsScreen.world2.shortName;

            return (
              <div
                key={lvl.id}
                className="flex flex-col justify-between rounded-xl border border-[#55DDF2]/25 bg-[#101F38]/85 p-4"
              >
                <div>
                  <p className="text-xs font-semibold text-[#E78CB5]">
                    {t(worldName, lang)} · {t(lvl.chapterLabel, lang)}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold text-[#FFF0D8]">
                    {t(lvl.title, lang)}
                  </h2>
                  <p className="mt-1 text-xs text-[#55DDF2]/85">{t(lvl.objective, lang)}</p>
                  <p className="mt-2 text-xs text-[#FFF0D8]/80 tabular-nums">
                    {t(UI_TEXT.progressScreen.outcomesExplored, lang)}: {exploredCount}/3
                  </p>
                </div>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onPlayLevel(lvl.id)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25466B] px-3 py-2 text-xs font-semibold text-[#55DDF2] hover:bg-[#55DDF2] hover:text-[#101F38] transition-colors cursor-pointer"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {rec
                        ? t(UI_TEXT.islandScreen.replayLevel, lang)
                        : t(UI_TEXT.islandScreen.enterLevel, lang)}
                    </span>
                  </button>
                ) : (
                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#FFF0D8]/15 bg-[#101F38]/70 px-3 py-2 text-xs font-medium text-[#FFF0D8]/55">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_TEXT.islandScreen.lockedLevel, lang)}</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* World 3: Forest of Choices (Locked) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#F6BD68]/25 bg-[#101F38]/65 p-4 opacity-80">
            <div>
              <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#F6BD68]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_TEXT.worldsScreen.lockedTag, lang)}</span>
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#FFF0D8]/80">
                {t(UI_TEXT.worldsScreen.world3.name, lang)}
              </h2>
              <p className="mt-1 text-xs text-[#FFF0D8]/60">
                {t(UI_TEXT.worldsScreen.world3.theme, lang)}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#F6BD68]/25 bg-[#101F38]/85 px-3 py-2 text-xs font-bold text-[#F6BD68]/80 cursor-not-allowed">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_TEXT.worldsScreen.lockedLabel, lang)}</span>
            </div>
          </div>
        </div>

        {/* Friendship Badges */}
        <div>
          <h2 className="font-display text-lg font-bold text-[#FFF0D8]">
            {t(UI_TEXT.progressScreen.badgesEarned, lang)}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {badgeKeys.map((key) => {
              const unlocked = progress.unlockedBadges.includes(key);
              const badge = UI_TEXT.badges[key];
              return (
                <div
                  key={key}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                    unlocked
                      ? 'border-[#32B8B5]/60 bg-[#25466B]/85'
                      : 'border-[#FFF0D8]/10 bg-[#101F38]/60 opacity-60'
                  }`}
                >
                  <Award
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      unlocked ? 'text-[#F6BD68]' : 'text-[#FFF0D8]/40'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#FFF0D8]">{t(badge.title, lang)}</p>
                    <p className="mt-0.5 text-xs text-[#FFF0D8]/80">{t(badge.desc, lang)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101F38]/85 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E78CB5]/50 bg-[#172D4B] p-6 shadow-2xl">
            <h3 className="font-display text-xl font-bold text-[#FFF0D8]">
              {t(UI_TEXT.progressScreen.resetConfirmTitle, lang)}
            </h3>
            <p className="mt-2 text-sm text-[#FFF0D8]/85">
              {t(UI_TEXT.progressScreen.resetConfirmBody, lang)}
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border border-[#FFF0D8]/20 bg-[#25466B] px-4 py-2 text-xs font-semibold text-[#FFF0D8] cursor-pointer"
              >
                {t(UI_TEXT.progressScreen.cancel, lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmOpen(false);
                }}
                className="rounded-xl bg-[#E78CB5] px-4 py-2 text-xs font-bold text-[#101F38] cursor-pointer"
              >
                {t(UI_TEXT.progressScreen.confirmReset, lang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
