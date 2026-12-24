import React from 'react';
import { ArrowRight, Lock, Star } from 'lucide-react';
import { t, UI_TEXT } from '../../data/translations';
import { Language, WorldId } from '../../types/game';

interface WorldSelectScreenProps {
  language: Language;
  worldCounts: Record<WorldId, number>;
  worldStars: Record<WorldId, number>;
  onEnterWorld: (worldId: WorldId) => void;
}

export const WorldSelectScreen: React.FC<WorldSelectScreenProps> = ({
  language,
  worldCounts,
  worldStars,
  onEnterWorld,
}) => {
  const worlds: Array<{
    id: WorldId;
    locked?: boolean;
    totalChapters: number;
    imageSrc: string;
    imagePos: string;
    borderClass: string;
    tagText: { en: string; ar: string };
    titleColor: string;
    themeColor: string;
    btnBg: string;
    btnText: string;
    btnHover: string;
    name: { en: string; ar: string };
    theme: { en: string; ar: string };
    desc: { en: string; ar: string };
    btnLabel: { en: string; ar: string };
  }> = [
    {
      id: 1,
      locked: false,
      totalChapters: 3,
      imageSrc: '/assets/aistudio/The_Adventure_Continues_d1f95455.jpg',
      imagePos: 'object-left',
      borderClass: 'border-[#55DDF2]/55',
      tagText: UI_TEXT.worldsScreen.playableTag,
      titleColor: 'text-[#55DDF2]',
      themeColor: 'text-[#E78CB5]',
      btnBg: 'bg-[#55DDF2]',
      btnText: 'text-[#101F38]',
      btnHover: 'hover:bg-[#32B8B5]',
      name: UI_TEXT.worldsScreen.world1.name,
      theme: UI_TEXT.worldsScreen.world1.theme,
      desc: UI_TEXT.worldsScreen.world1.desc,
      btnLabel: UI_TEXT.worldsScreen.enterWorldBtn,
    },
    {
      id: 2,
      locked: false,
      totalChapters: 2,
      imageSrc: '/assets/aistudio/Enter_AWALIM_3000ce5b.jpg',
      imagePos: 'object-center',
      borderClass: 'border-[#9C78D3]/60',
      tagText: UI_TEXT.worldsScreen.playableTagTwo,
      titleColor: 'text-[#9C78D3]',
      themeColor: 'text-[#55DDF2]',
      btnBg: 'bg-[#9C78D3]',
      btnText: 'text-[#FFF0D8]',
      btnHover: 'hover:bg-[#55DDF2] hover:text-[#101F38]',
      name: UI_TEXT.worldsScreen.world2.name,
      theme: UI_TEXT.worldsScreen.world2.theme,
      desc: UI_TEXT.worldsScreen.world2.desc,
      btnLabel: UI_TEXT.worldsScreen.enterWorld2Btn,
    },
    {
      id: 3,
      locked: true,
      totalChapters: 2,
      imageSrc: '/assets/aistudio/Forest_of_Choices_ab62ef9c.jpg',
      imagePos: 'object-right',
      borderClass: 'border-[#F6BD68]/25',
      tagText: UI_TEXT.worldsScreen.lockedTag,
      titleColor: 'text-[#FFF0D8]/75',
      themeColor: 'text-[#F6BD68]/70',
      btnBg: 'bg-[#101F38]/85',
      btnText: 'text-[#FFF0D8]/60',
      btnHover: '',
      name: UI_TEXT.worldsScreen.world3.name,
      theme: UI_TEXT.worldsScreen.world3.theme,
      desc: UI_TEXT.worldsScreen.world3.desc,
      btnLabel: UI_TEXT.worldsScreen.lockedLabel,
    },
  ];

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-64px)] flex-col justify-center px-6 py-8 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <h1
            className="font-display text-3xl font-bold text-[#FFF0D8] sm:text-4xl"
            style={{ textShadow: '0 4px 20px rgba(16, 31, 56, 0.95)' }}
          >
            {t(UI_TEXT.worldsScreen.title, language)}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#FFF0D8]/85 sm:text-base">
            {t(UI_TEXT.worldsScreen.subtitle, language)}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {worlds.map((world) => {
            const count = worldCounts[world.id] ?? 0;
            const stars = worldStars[world.id] ?? 0;
            const pct = Math.round((count / world.totalChapters) * 100);

            return (
              <div
                key={world.id}
                aria-disabled={world.locked ? 'true' : undefined}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl border ${world.borderClass} ${
                  world.locked
                    ? 'bg-[#172D4B]/80 opacity-90 shadow-[0_14px_35px_rgba(6,14,28,0.6)]'
                    : 'bg-[#172D4B]/94 shadow-[0_20px_50px_rgba(6,14,28,0.75)]'
                }`}
              >
                <div className="relative h-44 overflow-hidden bg-[#101F38]">
                  <img
                    src={world.imageSrc}
                    alt={t(world.name, language)}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${world.imagePos} ${
                      world.locked ? 'opacity-45 grayscale-[35%]' : ''
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#172D4B] ${
                      world.locked ? 'via-[#101F38]/65 to-[#101F38]/35' : 'via-[#172D4B]/30 to-transparent'
                    }`}
                  />

                  {world.locked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F6BD68]/70 bg-[#101F38]/92 text-[#F6BD68] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                        <Lock className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="rounded-lg border border-[#F6BD68]/50 bg-[#101F38]/90 px-3 py-1 text-xs font-bold tracking-wide text-[#F6BD68] uppercase">
                        {t(UI_TEXT.worldsScreen.lockedLabel, language)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        world.locked ? 'text-[#F6BD68]' : 'text-[#32B8B5]'
                      }`}
                    >
                      {world.locked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>
                        {t(world.tagText, language)}
                        {!world.locked ? ` · ${count}/${world.totalChapters}` : ''}
                      </span>
                    </p>
                    <h2 className={`mt-1 font-display text-2xl font-bold ${world.titleColor}`}>
                      {t(world.name, language)}
                    </h2>
                    <p className={`mt-2 text-xs font-semibold ${world.themeColor}`}>
                      {t(world.theme, language)}
                    </p>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        world.locked ? 'text-[#FFF0D8]/65' : 'text-[#FFF0D8]/85'
                      }`}
                    >
                      {t(world.desc, language)}
                    </p>
                  </div>

                  <div className="mt-6">
                    {!world.locked ? (
                      <>
                        <div className="mb-3 flex items-center justify-between text-xs text-[#F6BD68] tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <Star className="h-3.5 w-3.5 fill-[#F6BD68]" aria-hidden="true" />
                            <span>
                              {stars} {t(UI_TEXT.consequenceScreen.starsEarnedLabel, language)}
                            </span>
                          </span>
                          <span>{pct}%</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onEnterWorld(world.id)}
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl ${world.btnBg} px-5 py-3 text-sm font-bold ${world.btnText} transition-colors ${world.btnHover} cursor-pointer`}
                        >
                          <span>{t(world.btnLabel, language)}</span>
                          <ArrowRight
                            className={`h-4 w-4 ${language === 'ar' ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F6BD68]/30 bg-[#101F38]/85 px-5 py-3 text-sm font-bold text-[#FFF0D8]/60 cursor-not-allowed"
                      >
                        <Lock className="h-4 w-4 text-[#F6BD68]" aria-hidden="true" />
                        <span>{t(UI_TEXT.worldsScreen.lockedLabel, language)}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
