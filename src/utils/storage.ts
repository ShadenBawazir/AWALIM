import { GameProgress } from '../types/game';

const STORAGE_KEY = 'awalim_guest_progress_v1';

export const DEFAULT_PROGRESS: GameProgress = {
  character: 'alma',
  language: 'en',
  ageGroup: '7-10',
  soundEnabled: true,
  voiceEnabled: true,
  storyPace: 1,
  hasChosenCharacter: false,
  hasCompletedSetup: false,
  completedLevels: {},
  unlockedBadges: [],
  discoveredSpots: [],
  collectedItems: [],
};

export function loadLocalProgress(): GameProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLevels: parsed.completedLevels ?? {},
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      discoveredSpots: Array.isArray(parsed.discoveredSpots) ? parsed.discoveredSpots : [],
      collectedItems: Array.isArray(parsed.collectedItems) ? parsed.collectedItems : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveLocalProgress(progress: GameProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearLocalProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
