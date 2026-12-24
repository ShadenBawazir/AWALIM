import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { t, UI_TEXT } from '../data/translations';
import { Language, ScreenId, WorldId } from '../types/game';

interface TopNavBarProps {
  currentScreen: ScreenId;
  activeWorld: WorldId;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onOpenSettings: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentScreen,
  activeWorld,
  language,
  onNavigate,
  onOpenSettings,
}) => {
  const activeWorldLabel =
    activeWorld === 1
      ? UI_TEXT.worldsScreen.world1.shortName
      : activeWorld === 2
      ? UI_TEXT.worldsScreen.world2.shortName
      : UI_TEXT.worldsScreen.world3.shortName;

  const navItems: { id: ScreenId; label: { en: string; ar: string } }[] = [
    { id: 'welcome', label: UI_TEXT.nav.home },
    { id: 'worlds', label: UI_TEXT.nav.worlds },
    { id: 'island', label: activeWorldLabel },
    { id: 'progress', label: UI_TEXT.nav.progress },
    { id: 'parents', label: UI_TEXT.nav.parents },
  ];

  return (
    <header className="relative z-20 flex items-center justify-between gap-8 border-b border-[#55DDF2]/20 bg-[#101F38]/90 px-5 py-3.5 md:px-8">
      <button
        type="button"
        onClick={() => onNavigate('welcome')}
        className="font-display text-lg font-bold tracking-wide text-[#FFF0D8] transition-colors hover:text-[#55DDF2] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#55DDF2]"
      >
        {t(UI_TEXT.brandDual, language)}
      </button>

      <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
        {navItems.map((item) => {
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-0.5 border-b-2 ${
                active
                  ? 'border-[#55DDF2] text-[#55DDF2]'
                  : 'border-transparent text-[#FFF0D8]/80 hover:text-[#FFF0D8]'
              }`}
            >
              {t(item.label, language)}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-2 rounded-xl border border-[#9C78D3]/50 bg-[#172D4B] px-4 py-2 text-xs font-semibold text-[#FFF0D8] transition-colors hover:border-[#55DDF2] hover:bg-[#25466B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#55DDF2]" aria-hidden="true" />
          <span>{t(UI_TEXT.nav.settings, language)}</span>
        </button>
      </div>
    </header>
  );
};
