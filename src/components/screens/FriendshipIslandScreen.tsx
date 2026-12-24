import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Globe2, Lock, MapPin, Sparkles, Star } from 'lucide-react';
import { ISLAND_DISCOVERY_SPOTS, LEVELS } from '../../data/storyData';
import { t, UI_TEXT } from '../../data/translations';
import { Language, LevelCompletionRecord, LevelId, WorldId } from '../../types/game';

interface FriendshipIslandScreenProps {
  language: Language;
  activeWorld: WorldId;
  completedLevels: Partial<Record<LevelId, LevelCompletionRecord>>;
  discoveredSpots: string[];
  activeDiscovery: string | null;
  isLevelUnlocked: (levelId: LevelId) => boolean;
  onDismissDiscovery: () => void;
  onEnterLevel: (levelId: LevelId) => void;
  onSwitchWorlds: () => void;
}

export const FriendshipIslandScreen: React.FC<FriendshipIslandScreenProps> = ({
  language,
  activeWorld,
  completedLevels,
  discoveredSpots,
  activeDiscovery,
  isLevelUnlocked,
  onDismissDiscovery,
  onEnterLevel,
  onSwitchWorlds,
}) => {
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const worldLevels = LEVELS.filter((l) => l.worldId === activeWorld);
  const worldSpots = ISLAND_DISCOVERY_SPOTS.filter((s) => s.worldId === activeWorld);

  const discoveryObj = activeDiscovery
    ? ISLAND_DISCOVERY_SPOTS.find((s) => s.id === activeDiscovery)
    : null;

  const worldRestoredCount = worldLevels.filter((l) => completedLevels[l.id]?.restored).length;
  const worldDiscoveredCount = worldSpots.filter((s) => discoveredSpots.includes(s.id)).length;

  const worldTitle =
    activeWorld === 1
      ? UI_TEXT.worldsScreen.world1.shortName
      : activeWorld === 2
      ? UI_TEXT.worldsScreen.world2.shortName
      : UI_TEXT.worldsScreen.world3.shortName;

  const worldAccent =
    activeWorld === 1
      ? 'text-[#55DDF2] border-[#55DDF2]/30'
      : activeWorld === 2
      ? 'text-[#9C78D3] border-[#9C78D3]/40'
      : 'text-[#F6BD68] border-[#F6BD68]/40';

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-between px-4 py-4 md:px-8 md:py-6 pointer-events-none">
      {/* Top Floating Bar */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className={`rounded-2xl border ${worldAccent} bg-[#172D4B]/92 px-4 py-3 shadow-lg pointer-events-auto`}>
          <h1 className={`font-display text-xl font-bold sm:text-2xl ${worldAccent.split(' ')[0]}`}>
            {t(worldTitle, language)}
          </h1>
          <p className="mt-0.5 text-xs text-[#FFF0D8]/85">
            {t(UI_TEXT.islandScreen.exploreHint, language)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
          <div className="rounded-2xl border border-[#32B8B5]/40 bg-[#172D4B]/92 px-4 py-2.5 text-xs font-semibold text-[#32B8B5] shadow-lg tabular-nums">
            {t(UI_TEXT.islandScreen.restorationProgress, language)}: {worldRestoredCount}/{worldLevels.length}
          </div>
          <div className="rounded-2xl border border-[#F6BD68]/30 bg-[#172D4B]/92 px-4 py-2.5 text-xs font-semibold text-[#F6BD68] shadow-lg tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t(UI_TEXT.islandScreen.discoveries, language)}: {worldDiscoveredCount}/{worldSpots.length}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={onSwitchWorlds}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#55DDF2]/40 bg-[#172D4B]/92 px-4 py-2.5 text-xs font-semibold text-[#55DDF2] shadow-lg hover:bg-[#25466B] cursor-pointer"
          >
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_TEXT.nav.worlds, language)}</span>
          </button>
        </div>
      </div>

      {/* Discovery Toast */}
      {discoveryObj && (
        <div className="mx-auto max-w-md rounded-2xl border border-[#F6BD68]/55 bg-[#172D4B]/95 p-4 text-center shadow-2xl pointer-events-auto">
          <p className="text-xs font-semibold text-[#F6BD68]">
            {t(UI_TEXT.islandScreen.discoveries, language)}
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-[#55DDF2]">
            {t(discoveryObj.title, language)}
          </h3>
          <p className="mt-1.5 text-sm text-[#FFF0D8]/90">
            {t(discoveryObj.description, language)}
          </p>
          <button
            type="button"
            onClick={onDismissDiscovery}
            className="mt-3 rounded-lg bg-[#25466B] px-4 py-1.5 text-xs font-semibold text-[#FFF0D8] hover:bg-[#32B8B5]/30 cursor-pointer"
          >
            {t(UI_TEXT.worldsScreen.close, language)}
          </button>
        </div>
      )}

      {/* Collapsible Bottom Story Chapters Dock */}
      <div className="mx-auto w-full max-w-5xl pointer-events-auto">
        <div className="mb-2 flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((c) => !c)}
            className="inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-[#55DDF2]/35 bg-[#172D4B]/92 px-4 py-1.5 text-xs font-semibold text-[#55DDF2] hover:bg-[#25466B] cursor-pointer"
          >
            {dockCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            <span>
              {dockCollapsed
                ? t(UI_TEXT.islandScreen.showPanel, language)
                : t(UI_TEXT.islandScreen.hidePanel, language)}
            </span>
          </button>
        </div>

        {!dockCollapsed && (
          <div
            className={`grid grid-cols-1 gap-3 rounded-2xl border border-[#55DDF2]/35 bg-[#172D4B]/92 p-4 shadow-[0_20px_50px_rgba(6,14,28,0.8)] ${
              worldLevels.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
            }`}
          >
            {worldLevels.map((lvl) => {
              const record = completedLevels[lvl.id];
              const unlocked = isLevelUnlocked(lvl.id);
              const restored = Boolean(record?.restored);

              return (
                <div
                  key={lvl.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                    restored
                      ? 'border-[#32B8B5]/60 bg-[#101F38]/80'
                      : unlocked
                      ? 'border-[#F6BD68]/55 bg-[#25466B]/85'
                      : 'border-[#FFF0D8]/10 bg-[#101F38]/60 opacity-75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#E78CB5]">
                        {t(lvl.chapterLabel, language)} · {t(lvl.locationName, language)}
                      </span>
                      {restored && (
                        <span className="inline-flex items-center gap-1 font-bold text-[#32B8B5]">
                          <Star className="h-3.5 w-3.5 fill-[#F6BD68] text-[#F6BD68]" aria-hidden="true" />
                          <span>{t(UI_TEXT.islandScreen.restoredLabel, language)}</span>
                        </span>
                      )}
                    </div>

                    <h2 className="mt-1 font-display text-lg font-bold text-[#FFF0D8]">
                      {t(lvl.title, language)}
                    </h2>
                    <p className="mt-1 text-xs text-[#FFF0D8]/80">
                      {t(lvl.teaser, language)}
                    </p>
                  </div>

                  <div className="mt-3">
                    {unlocked ? (
                      <button
                        type="button"
                        onClick={() => onEnterLevel(lvl.id)}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                          restored
                            ? 'border border-[#32B8B5] bg-[#172D4B] text-[#32B8B5] hover:bg-[#32B8B5]/15'
                            : 'bg-[#F6BD68] text-[#101F38] hover:bg-[#55DDF2]'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {record
                            ? t(UI_TEXT.islandScreen.replayLevel, language)
                            : t(UI_TEXT.islandScreen.enterLevel, language)}
                        </span>
                      </button>
                    ) : (
                      <div className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#FFF0D8]/15 bg-[#101F38]/70 px-3 py-2 text-xs font-medium text-[#FFF0D8]/60">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t(UI_TEXT.islandScreen.lockedLevel, language)}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
