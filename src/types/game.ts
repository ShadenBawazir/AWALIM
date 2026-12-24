export type Language = 'en' | 'ar';

export type AgeGroup = '7-10' | '11-15';

export type CharacterId = 'alma' | 'yasser';

export type WorldId = 1 | 2 | 3;

export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ChoiceKey = 'A' | 'B' | 'C';

export type VoiceRole = 'narrator' | 'alma' | 'yasser' | 'girl_npc' | 'boy_npc' | 'elder';

export type StoryPace = 0.85 | 1 | 1.2;

export type ScreenId =
  | 'welcome'
  | 'character'
  | 'setup'
  | 'worlds'
  | 'island'
  | 'story'
  | 'consequence'
  | 'mission'
  | 'progress'
  | 'parents';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface StoryBeat {
  id: string;
  speaker: 'narrator' | 'lead' | 'companion' | 'npc';
  voiceRole?: VoiceRole;
  speakerName: LocalizedText;
  text: LocalizedText;
  cameraFocus: 'wide' | 'lead' | 'npc' | 'prop';
  npcMood?: 'idle' | 'happy' | 'sad' | 'wave';
}

export interface StoryHotspot {
  id: string;
  objectKey: string;
  voiceRole: VoiceRole;
  label: LocalizedText;
  speaker: LocalizedText;
  dialogue: LocalizedText;
  collectibleItemId?: string;
}

export interface LevelChoice {
  key: ChoiceKey;
  actionLine: LocalizedText;
  intentionTag: LocalizedText;
  decisionTrait: 'empathetic' | 'observant' | 'hesitant' | 'independent' | 'supportive';
  isRestorative: boolean;
  storyBeats: StoryBeat[];
  worldTransformation: LocalizedText;
  emotionalReflection: LocalizedText;
  starsAwarded: number;
  badgeId?: string;
  magicalItem?: {
    id: string;
    name: LocalizedText;
    description: LocalizedText;
  };
}

export type ObjectiveKey = 'empathy' | 'cooperation' | 'support' | 'truth' | 'digital' | 'peace' | 'stewardship';

export interface LevelDefinition {
  id: LevelId;
  worldId: WorldId;
  chapterLabel: LocalizedText;
  title: LocalizedText;
  locationName: LocalizedText;
  objective: LocalizedText;
  objectiveKey: ObjectiveKey;
  teaser: LocalizedText;
  openingBeats: (
    leadName: LocalizedText,
    companionName: LocalizedText,
    leadRole: CharacterId,
    companionRole: CharacterId
  ) => StoryBeat[];
  hotspots: StoryHotspot[];
  momentPrompt: LocalizedText;
  choices: LevelChoice[];
  coreMission: LocalizedText;
}

export interface CuratedMission {
  id: string;
  ageGroup: AgeGroup;
  objectiveKey: ObjectiveKey;
  preferredTraits: Array<'empathetic' | 'observant' | 'hesitant' | 'independent' | 'supportive'>;
  title: LocalizedText;
  description: LocalizedText;
  safetyTip: LocalizedText;
}

export interface MissionRecommendation {
  mission: CuratedMission;
  source: 'gemini' | 'prototype-simulation';
  personalNote: LocalizedText;
}

export interface LevelCompletionRecord {
  levelId: LevelId;
  lastChoice: ChoiceKey;
  restored: boolean;
  exploredChoices: ChoiceKey[];
  starsEarned: number;
  missionAccepted: boolean;
  missionCompleted: boolean;
  recommendedMissionId?: string;
}

export interface GameProgress {
  character: CharacterId;
  language: Language;
  ageGroup: AgeGroup;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  storyPace: StoryPace;
  hasChosenCharacter: boolean;
  hasCompletedSetup: boolean;
  completedLevels: Partial<Record<LevelId, LevelCompletionRecord>>;
  unlockedBadges: string[];
  discoveredSpots: string[];
  collectedItems: string[];
}

export interface IslandHotspotInfo {
  id: string;
  worldId: WorldId;
  title: LocalizedText;
  description: LocalizedText;
}
