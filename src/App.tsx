import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AwalimViewport } from './components/AwalimViewport';
import { SettingsModal } from './components/SettingsModal';
import { TopNavBar } from './components/TopNavBar';
import { CharacterSelectScreen } from './components/screens/CharacterSelectScreen';
import { ConsequenceScreen } from './components/screens/ConsequenceScreen';
import { FriendshipIslandScreen } from './components/screens/FriendshipIslandScreen';
import { LanguageAgeScreen } from './components/screens/LanguageAgeScreen';
import { MissionScreen } from './components/screens/MissionScreen';
import { ParentInfoScreen } from './components/screens/ParentInfoScreen';
import { ProgressScreen } from './components/screens/ProgressScreen';
import { StoryScreen } from './components/screens/StoryScreen';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { WorldSelectScreen } from './components/screens/WorldSelectScreen';
import { CURATED_MISSIONS, selectRuleBasedMission } from './data/missionsLibrary';
import { LEVELS } from './data/storyData';
import { UI_TEXT } from './data/translations';
import {
  AgeGroup,
  CharacterId,
  ChoiceKey,
  GameProgress,
  Language,
  LevelId,
  MissionRecommendation,
  ScreenId,
  StoryPace,
  WorldId,
} from './types/game';
import { soundFx } from './utils/sound';
import { clearLocalProgress, DEFAULT_PROGRESS, loadLocalProgress, saveLocalProgress } from './utils/storage';
import { voicePlayer, VoiceStatus } from './utils/voicePlayer';

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => loadLocalProgress());
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('welcome');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [activeWorldId, setActiveWorldId] = useState<WorldId>(1);
  const [activeLevelId, setActiveLevelId] = useState<LevelId>(1);
  const [storyBeatIndex, setStoryBeatIndex] = useState(0);
  const [consequenceBeatIndex, setConsequenceBeatIndex] = useState(0);
  const [missionBurstAt, setMissionBurstAt] = useState(0);
  const [selectedChoiceKey, setSelectedChoiceKey] = useState<ChoiceKey | null>(null);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [checkedHotspots, setCheckedHotspots] = useState<string[]>([]);
  const [activeDiscovery, setActiveDiscovery] = useState<string | null>(null);

  const [recommendation, setRecommendation] = useState<MissionRecommendation | null>(null);
  const [loadingMission, setLoadingMission] = useState(false);

  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>('idle');
  const [voiceProgress, setVoiceProgress] = useState(0);
  const [welcomeIntroNarrating, setWelcomeIntroNarrating] = useState(false);
  const storyPaceRef = useRef<StoryPace>(progress.storyPace);
  storyPaceRef.current = progress.storyPace;

  useEffect(() => {
    document.documentElement.dir = progress.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = progress.language;
  }, [progress.language]);

  useEffect(() => {
    saveLocalProgress(progress);
  }, [progress]);

  useEffect(() => {
    voicePlayer.setCallbacks({
      onStatusChange: (status) => setVoiceStatus(status),
      onProgress: (ratio) => setVoiceProgress(ratio),
    });
    return () => {
      voicePlayer.setCallbacks(null);
      voicePlayer.stop();
    };
  }, []);

  const completedLevelIds = useMemo(
    () => Object.keys(progress.completedLevels).map((k) => Number(k) as LevelId),
    [progress.completedLevels]
  );

  const restoredLevelIds = useMemo(
    () =>
      Object.values(progress.completedLevels)
        .filter((rec) => rec?.restored)
        .map((rec) => rec!.levelId),
    [progress.completedLevels]
  );

  const unlockedMaxLevel: LevelId = useMemo(() => {
    if (progress.completedLevels[2]) return 3;
    if (progress.completedLevels[1]) return 2;
    return 1;
  }, [progress.completedLevels]);

  const isLevelUnlocked = useCallback(
    (levelId: LevelId): boolean => {
      if (levelId === 1 || levelId === 4) return true;
      if (levelId === 2) return Boolean(progress.completedLevels[1]);
      if (levelId === 3) return Boolean(progress.completedLevels[2]);
      if (levelId === 5) return Boolean(progress.completedLevels[4]);
      return false;
    },
    [progress.completedLevels]
  );

  const worldCounts = useMemo<Record<WorldId, number>>(() => {
    const counts: Record<WorldId, number> = { 1: 0, 2: 0, 3: 0 };
    LEVELS.forEach((lvl) => {
      if (progress.completedLevels[lvl.id]?.restored) {
        counts[lvl.worldId] += 1;
      }
    });
    return counts;
  }, [progress.completedLevels]);

  const worldStars = useMemo<Record<WorldId, number>>(() => {
    const stars: Record<WorldId, number> = { 1: 0, 2: 0, 3: 0 };
    LEVELS.forEach((lvl) => {
      const rec = progress.completedLevels[lvl.id];
      if (rec) {
        stars[lvl.worldId] += (rec.starsEarned ?? 0) + (rec.missionCompleted ? 1 : 0);
      }
    });
    return stars;
  }, [progress.completedLevels]);

  const navigate = useCallback(
    (next: ScreenId) => {
      soundFx.click(progress.soundEnabled);
      if (next !== 'welcome') {
        setWelcomeIntroNarrating(false);
      }
      setPreviousScreen(screen);
      setScreen(next);
    },
    [progress.soundEnabled, screen]
  );

  const activeLevel = useMemo(
    () => LEVELS.find((l) => l.id === activeLevelId) ?? LEVELS[0],
    [activeLevelId]
  );

  const leadName = useMemo(
    () =>
      progress.character === 'alma'
        ? UI_TEXT.characterScreen.alma.name
        : UI_TEXT.characterScreen.yasser.name,
    [progress.character]
  );

  const companionName = useMemo(
    () =>
      progress.character === 'alma'
        ? UI_TEXT.characterScreen.yasser.name
        : UI_TEXT.characterScreen.alma.name,
    [progress.character]
  );

  const companionRole: CharacterId = progress.character === 'alma' ? 'yasser' : 'alma';

  const openingBeats = useMemo(
    () => activeLevel.openingBeats(leadName, companionName, progress.character, companionRole),
    [activeLevel, companionName, companionRole, leadName, progress.character]
  );

  const activeChoice = useMemo(
    () => activeLevel.choices.find((c) => c.key === selectedChoiceKey) ?? activeLevel.choices[0],
    [activeLevel, selectedChoiceKey]
  );

  const welcomeIntroText = useMemo(
    () =>
      `${UI_TEXT.portalDiscovery[progress.language]} ${UI_TEXT.welcomeSub[progress.language]}`,
    [progress.language]
  );

  useEffect(() => {
    if (screen === 'welcome') {
      if (welcomeIntroNarrating) {
        void voicePlayer.play({
          text: welcomeIntroText,
          role: 'narrator',
          language: progress.language,
          pace: storyPaceRef.current,
          enabled: progress.voiceEnabled,
        });
      } else {
        voicePlayer.stop();
      }
      return;
    }

    if (screen === 'story') {
      if (storyBeatIndex < openingBeats.length) {
        const beat = openingBeats[storyBeatIndex];
        void voicePlayer.play({
          text: beat.text[progress.language],
          role: beat.voiceRole ?? 'narrator',
          language: progress.language,
          pace: storyPaceRef.current,
          enabled: progress.voiceEnabled,
        });
      } else if (activeHotspotId) {
        const spot = activeLevel.hotspots.find((h) => h.id === activeHotspotId);
        if (spot) {
          void voicePlayer.play({
            text: spot.dialogue[progress.language],
            role: spot.voiceRole,
            language: progress.language,
            pace: storyPaceRef.current,
            enabled: progress.voiceEnabled,
          });
        }
      } else {
        voicePlayer.stop();
      }
      return;
    }

    if (screen === 'consequence') {
      if (consequenceBeatIndex < activeChoice.storyBeats.length) {
        const beat = activeChoice.storyBeats[consequenceBeatIndex];
        void voicePlayer.play({
          text: beat.text[progress.language],
          role: beat.voiceRole ?? 'narrator',
          language: progress.language,
          pace: storyPaceRef.current,
          enabled: progress.voiceEnabled,
        });
      } else {
        voicePlayer.stop();
      }
      return;
    }

    voicePlayer.stop();
  }, [
    activeChoice.storyBeats,
    activeHotspotId,
    activeLevel.hotspots,
    consequenceBeatIndex,
    openingBeats,
    progress.language,
    progress.voiceEnabled,
    screen,
    storyBeatIndex,
    welcomeIntroNarrating,
    welcomeIntroText,
  ]);

  const cameraFocus: 'wide' | 'lead' | 'npc' | 'prop' = useMemo(() => {
    if (screen === 'story') {
      if (storyBeatIndex < openingBeats.length) {
        return openingBeats[storyBeatIndex].cameraFocus;
      }
      if (
        activeHotspotId &&
        ['lantern', 'bridge_stones', 'lantern_craft', 'ledger', 'mystery_scroll', 'signpost', 'great_roots'].includes(
          activeHotspotId
        )
      ) {
        return 'prop';
      }
      if (activeHotspotId) return 'npc';
      return 'wide';
    }
    if (screen === 'consequence') {
      if (consequenceBeatIndex < activeChoice.storyBeats.length) {
        return activeChoice.storyBeats[consequenceBeatIndex].cameraFocus;
      }
      return 'wide';
    }
    return 'wide';
  }, [activeChoice.storyBeats, activeHotspotId, consequenceBeatIndex, openingBeats, screen, storyBeatIndex]);

  const handleSelectCharacter = useCallback(
    (char: CharacterId) => {
      soundFx.selectHero(progress.soundEnabled);
      setProgress((prev) => ({
        ...prev,
        character: char,
        hasChosenCharacter: true,
      }));
    },
    [progress.soundEnabled]
  );

  const handleEnterLevel = useCallback(
    (levelId: LevelId) => {
      if (!isLevelUnlocked(levelId)) return;
      const lvl = LEVELS.find((l) => l.id === levelId);
      if (lvl) {
        setActiveWorldId(lvl.worldId);
      }
      soundFx.portalEnter(progress.soundEnabled);
      setActiveLevelId(levelId);
      setStoryBeatIndex(0);
      setConsequenceBeatIndex(0);
      setSelectedChoiceKey(null);
      setActiveHotspotId(null);
      setCheckedHotspots([]);
      setActiveDiscovery(null);
      setScreen('story');
    },
    [isLevelUnlocked, progress.soundEnabled]
  );

  const handleEnterWorld = useCallback(
    (worldId: WorldId) => {
      if (worldId === 3) return;
      soundFx.portalEnter(progress.soundEnabled);
      setActiveWorldId(worldId);
      setActiveDiscovery(null);
      setScreen('island');
    },
    [progress.soundEnabled]
  );

  const handleSelectHotspot = useCallback(
    (hotspotId: string) => {
      soundFx.discovery(progress.soundEnabled);
      setActiveHotspotId(hotspotId);
      setCheckedHotspots((prev) => {
        const next = prev.includes(hotspotId) ? prev : [...prev, hotspotId];
        if (next.length >= 2) {
          setProgress((p) =>
            p.unlockedBadges.includes('curious_listener')
              ? p
              : { ...p, unlockedBadges: [...p.unlockedBadges, 'curious_listener'] }
          );
        }
        return next;
      });
    },
    [progress.soundEnabled]
  );

  const handleDiscoverSpot = useCallback(
    (spotId: string) => {
      soundFx.discovery(progress.soundEnabled);
      setActiveDiscovery(spotId);
      setProgress((prev) => {
        const spots = prev.discoveredSpots.includes(spotId)
          ? prev.discoveredSpots
          : [...prev.discoveredSpots, spotId];
        const badges =
          spots.length >= 2 && !prev.unlockedBadges.includes('island_explorer')
            ? [...prev.unlockedBadges, 'island_explorer']
            : prev.unlockedBadges;
        return { ...prev, discoveredSpots: spots, unlockedBadges: badges };
      });
    },
    [progress.soundEnabled]
  );

  const handleSelectChoice = useCallback(
    (choiceKey: ChoiceKey) => {
      const choiceObj = activeLevel.choices.find((c) => c.key === choiceKey);
      if (!choiceObj) return;

      if (choiceObj.isRestorative) {
        soundFx.celebrate(progress.soundEnabled);
      } else {
        soundFx.gentleReflect(progress.soundEnabled);
      }

      setSelectedChoiceKey(choiceKey);
      setConsequenceBeatIndex(0);
      setProgress((prev) => {
        const existing = prev.completedLevels[activeLevel.id];
        const explored = existing?.exploredChoices ?? [];
        const nextExplored = explored.includes(choiceKey) ? explored : [...explored, choiceKey];
        const bestStars = Math.max(existing?.starsEarned ?? 0, choiceObj.starsAwarded);
        const nextBadges =
          choiceObj.badgeId && !prev.unlockedBadges.includes(choiceObj.badgeId)
            ? [...prev.unlockedBadges, choiceObj.badgeId]
            : prev.unlockedBadges;
        const itemId = choiceObj.magicalItem?.id;
        const nextItems =
          itemId && !prev.collectedItems.includes(itemId)
            ? [...prev.collectedItems, itemId]
            : prev.collectedItems;

        return {
          ...prev,
          completedLevels: {
            ...prev.completedLevels,
            [activeLevel.id]: {
              levelId: activeLevel.id,
              lastChoice: choiceKey,
              restored: Boolean(existing?.restored || choiceObj.isRestorative),
              exploredChoices: nextExplored,
              starsEarned: bestStars,
              missionAccepted: existing?.missionAccepted ?? false,
              missionCompleted: existing?.missionCompleted ?? false,
              recommendedMissionId: existing?.recommendedMissionId,
            },
          },
          unlockedBadges: nextBadges,
          collectedItems: nextItems,
        };
      });
      setScreen('consequence');
    },
    [activeLevel, progress.soundEnabled]
  );

  const fetchMissionRecommendation = useCallback(
    async (levelId: LevelId, choiceKey: ChoiceKey, ageGroup: AgeGroup) => {
      setLoadingMission(true);
      const fallback = selectRuleBasedMission({
        ageGroup,
        levelId,
        lastChoice: choiceKey,
      });

      try {
        const resp = await fetch('/api/recommend-mission', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ageGroup,
            levelId,
            lastChoice: choiceKey,
            completedLevels: completedLevelIds,
          }),
        });
        if (!resp.ok) throw new Error('API unavailable');
        const data = (await resp.json()) as {
          source: 'gemini' | 'prototype-simulation';
          missionId: string;
          personalNote: { en: string; ar: string };
        };
        const matched = CURATED_MISSIONS.find((m) => m.id === data.missionId) ?? fallback.mission;
        setRecommendation({
          mission: matched,
          source: data.source,
          personalNote: data.personalNote ?? fallback.personalNote,
        });
      } catch {
        setRecommendation({
          mission: fallback.mission,
          source: 'prototype-simulation',
          personalNote: fallback.personalNote,
        });
      } finally {
        setLoadingMission(false);
      }
    },
    [completedLevelIds]
  );

  const handleContinueToMission = useCallback(() => {
    soundFx.click(progress.soundEnabled);
    const choiceToUse = selectedChoiceKey ?? 'A';
    setScreen('mission');
    fetchMissionRecommendation(activeLevelId, choiceToUse, progress.ageGroup);
  }, [activeLevelId, fetchMissionRecommendation, progress.ageGroup, progress.soundEnabled, selectedChoiceKey]);

  const handleAcceptMission = useCallback(() => {
    soundFx.celebrate(progress.soundEnabled);
    setMissionBurstAt(Date.now());
    setProgress((prev) => {
      const existing = prev.completedLevels[activeLevelId];
      if (!existing) return prev;
      return {
        ...prev,
        completedLevels: {
          ...prev.completedLevels,
          [activeLevelId]: {
            ...existing,
            missionAccepted: true,
            recommendedMissionId: recommendation?.mission.id,
          },
        },
      };
    });
  }, [activeLevelId, progress.soundEnabled, recommendation?.mission.id]);

  const handleCompleteMissionToday = useCallback(() => {
    soundFx.celebrate(progress.soundEnabled);
    setMissionBurstAt(Date.now());
    setProgress((prev) => {
      const existing = prev.completedLevels[activeLevelId];
      if (!existing) return prev;
      const nextBadges = prev.unlockedBadges.includes('mission_hero')
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, 'mission_hero'];
      return {
        ...prev,
        unlockedBadges: nextBadges,
        completedLevels: {
          ...prev.completedLevels,
          [activeLevelId]: {
            ...existing,
            missionAccepted: true,
            missionCompleted: true,
          },
        },
      };
    });
  }, [activeLevelId, progress.soundEnabled]);

  const handleResetProgress = useCallback(() => {
    clearLocalProgress();
    voicePlayer.stop();
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      language: prev.language,
      soundEnabled: prev.soundEnabled,
      voiceEnabled: prev.voiceEnabled,
      storyPace: prev.storyPace,
    }));
    setActiveWorldId(1);
    setActiveLevelId(1);
    setStoryBeatIndex(0);
    setConsequenceBeatIndex(0);
    setMissionBurstAt(0);
    setSelectedChoiceKey(null);
    setActiveHotspotId(null);
    setCheckedHotspots([]);
    setWelcomeIntroNarrating(false);
    setScreen('welcome');
  }, []);

  const handleTogglePlayPause = useCallback(() => {
    if (voiceStatus === 'playing') {
      voicePlayer.pause();
    } else if (voiceStatus === 'paused') {
      voicePlayer.resume();
    } else if (!progress.voiceEnabled) {
      setProgress((prev) => ({ ...prev, voiceEnabled: true }));
    } else {
      voicePlayer.replay(true);
    }
  }, [progress.voiceEnabled, voiceStatus]);

  const handleReplayVoice = useCallback(() => {
    if (!progress.voiceEnabled) {
      setProgress((prev) => ({ ...prev, voiceEnabled: true }));
      return;
    }
    voicePlayer.replay(true);
  }, [progress.voiceEnabled]);

  const handleChangePace = useCallback((nextPace: StoryPace) => {
    voicePlayer.setPace(nextPace);
    setProgress((prev) => ({ ...prev, storyPace: nextPace }));
  }, []);

  const handleCyclePace = useCallback(() => {
    const order: StoryPace[] = [0.85, 1, 1.2];
    const idx = order.indexOf(progress.storyPace);
    const nextPace = order[(idx + 1) % order.length];
    handleChangePace(nextPace);
  }, [handleChangePace, progress.storyPace]);

  const handleToggleVoiceEnabled = useCallback(() => {
    setProgress((prev) => {
      const next = !prev.voiceEnabled;
      if (!next) voicePlayer.stop();
      return { ...prev, voiceEnabled: next };
    });
  }, []);

  const currentRecord = progress.completedLevels[activeLevelId];
  const allLevelsDone = restoredLevelIds.filter((id) => id <= 5).length === 5;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#101F38] text-[#FFF0D8]">
      {/* Persistent Interactive 3D Fantasy Viewport */}
      <AwalimViewport
        screen={screen}
        selectedCharacter={progress.character}
        activeWorld={activeWorldId}
        activeLevel={activeLevelId}
        selectedChoice={selectedChoiceKey}
        storyBeatIndex={storyBeatIndex}
        consequenceBeatIndex={consequenceBeatIndex}
        missionBurstAt={missionBurstAt}
        cameraFocus={cameraFocus}
        unlockedMaxLevel={unlockedMaxLevel}
        completedLevels={completedLevelIds}
        restoredLevels={restoredLevelIds}
        onSelectCharacterIn3D={handleSelectCharacter}
        onSelectLevelBeacon={handleEnterLevel}
        onDiscoverSpot={handleDiscoverSpot}
        onSelectStoryHotspot={handleSelectHotspot}
      />

      {/* Top Navigation Contract */}
      <TopNavBar
        currentScreen={screen}
        activeWorld={activeWorldId}
        language={progress.language}
        onNavigate={navigate}
        onOpenSettings={() => {
          soundFx.click(progress.soundEnabled);
          setSettingsOpen(true);
        }}
      />

      {/* Active Screen Overlay */}
      <main className="relative z-10">
        {screen === 'welcome' && (
          <WelcomeScreen
            language={progress.language}
            introNarrating={welcomeIntroNarrating}
            introText={welcomeIntroText}
            voiceStatus={voiceStatus}
            voiceProgress={voiceProgress}
            voiceEnabled={progress.voiceEnabled}
            storyPace={progress.storyPace}
            onStartAdventure={() => {
              soundFx.portalEnter(progress.soundEnabled);
              setWelcomeIntroNarrating(false);
              if (progress.hasChosenCharacter && progress.hasCompletedSetup) {
                setScreen('worlds');
              } else {
                setScreen('character');
              }
            }}
            onChooseCharacter={() => navigate('character')}
            onSelectLanguage={() => navigate('setup')}
            onParentInfo={() => navigate('parents')}
            onListenIntro={() => {
              soundFx.click(progress.soundEnabled);
              setWelcomeIntroNarrating(true);
            }}
            onDismissIntro={() => {
              voicePlayer.skip();
              setWelcomeIntroNarrating(false);
            }}
            onTogglePlayPause={handleTogglePlayPause}
            onReplayVoice={handleReplayVoice}
            onCyclePace={handleCyclePace}
            onToggleVoiceEnabled={handleToggleVoiceEnabled}
          />
        )}

        {screen === 'character' && (
          <CharacterSelectScreen
            language={progress.language}
            selectedCharacter={progress.character}
            onSelectCharacter={handleSelectCharacter}
            onContinue={() => {
              soundFx.click(progress.soundEnabled);
              setProgress((prev) => ({ ...prev, hasChosenCharacter: true }));
              setScreen(progress.hasCompletedSetup ? 'worlds' : 'setup');
            }}
          />
        )}

        {screen === 'setup' && (
          <LanguageAgeScreen
            language={progress.language}
            ageGroup={progress.ageGroup}
            soundEnabled={progress.soundEnabled}
            onChangeLanguage={(lang: Language) => {
              soundFx.click(progress.soundEnabled);
              setProgress((prev) => ({ ...prev, language: lang }));
            }}
            onChangeAgeGroup={(age: AgeGroup) => {
              soundFx.click(progress.soundEnabled);
              setProgress((prev) => ({ ...prev, ageGroup: age }));
            }}
            onToggleSound={() => {
              setProgress((prev) => {
                const next = !prev.soundEnabled;
                if (next) soundFx.click(true);
                return { ...prev, soundEnabled: next };
              });
            }}
            onContinue={() => {
              soundFx.portalEnter(progress.soundEnabled);
              setProgress((prev) => ({ ...prev, hasCompletedSetup: true }));
              setScreen('worlds');
            }}
          />
        )}

        {screen === 'worlds' && (
          <WorldSelectScreen
            language={progress.language}
            worldCounts={worldCounts}
            worldStars={worldStars}
            onEnterWorld={handleEnterWorld}
          />
        )}

        {screen === 'island' && (
          <FriendshipIslandScreen
            language={progress.language}
            activeWorld={activeWorldId}
            completedLevels={progress.completedLevels}
            discoveredSpots={progress.discoveredSpots}
            activeDiscovery={activeDiscovery}
            isLevelUnlocked={isLevelUnlocked}
            onDismissDiscovery={() => setActiveDiscovery(null)}
            onEnterLevel={handleEnterLevel}
            onSwitchWorlds={() => navigate('worlds')}
          />
        )}

        {screen === 'story' && (
          <StoryScreen
            language={progress.language}
            character={progress.character}
            level={activeLevel}
            beatIndex={storyBeatIndex}
            openingBeats={openingBeats}
            activeHotspotId={activeHotspotId}
            checkedHotspots={checkedHotspots}
            voiceStatus={voiceStatus}
            voiceProgress={voiceProgress}
            voiceEnabled={progress.voiceEnabled}
            storyPace={progress.storyPace}
            onAdvanceBeat={() => {
              soundFx.click(progress.soundEnabled);
              setStoryBeatIndex((i) => i + 1);
            }}
            onSkipToExplore={() => {
              voicePlayer.skip();
              setStoryBeatIndex(openingBeats.length);
            }}
            onSelectHotspot={handleSelectHotspot}
            onDismissHotspot={() => {
              voicePlayer.stop();
              setActiveHotspotId(null);
            }}
            onSelectChoice={(choiceKey) => {
              voicePlayer.stop();
              handleSelectChoice(choiceKey);
            }}
            onBackToIsland={() => navigate('island')}
            onTogglePlayPause={handleTogglePlayPause}
            onReplayVoice={handleReplayVoice}
            onCyclePace={handleCyclePace}
            onToggleVoiceEnabled={handleToggleVoiceEnabled}
          />
        )}

        {screen === 'consequence' && (
          <ConsequenceScreen
            language={progress.language}
            level={activeLevel}
            choice={activeChoice}
            beatIndex={consequenceBeatIndex}
            voiceStatus={voiceStatus}
            voiceProgress={voiceProgress}
            voiceEnabled={progress.voiceEnabled}
            storyPace={progress.storyPace}
            onAdvanceBeat={() => {
              soundFx.click(progress.soundEnabled);
              setConsequenceBeatIndex((i) => i + 1);
            }}
            onSkipToSummary={() => {
              voicePlayer.skip();
              setConsequenceBeatIndex(activeChoice.storyBeats.length);
            }}
            onRetryChoice={() => {
              soundFx.click(progress.soundEnabled);
              voicePlayer.stop();
              setSelectedChoiceKey(null);
              setActiveHotspotId(null);
              setStoryBeatIndex(openingBeats.length);
              setScreen('story');
            }}
            onContinueToMission={handleContinueToMission}
            onTogglePlayPause={handleTogglePlayPause}
            onReplayVoice={handleReplayVoice}
            onCyclePace={handleCyclePace}
            onToggleVoiceEnabled={handleToggleVoiceEnabled}
          />
        )}

        {screen === 'mission' && (
          <MissionScreen
            language={progress.language}
            level={activeLevel}
            recommendation={recommendation}
            loading={loadingMission}
            missionAccepted={Boolean(currentRecord?.missionAccepted)}
            missionCompleted={Boolean(currentRecord?.missionCompleted)}
            allLevelsDone={allLevelsDone}
            onAcceptMission={handleAcceptMission}
            onCompleteMissionToday={handleCompleteMissionToday}
            onReturnIsland={() => navigate('island')}
            onViewProgress={() => navigate('progress')}
          />
        )}

        {screen === 'progress' && (
          <ProgressScreen
            progress={progress}
            isLevelUnlocked={isLevelUnlocked}
            onPlayLevel={(lvl) => {
              if (isLevelUnlocked(lvl)) {
                handleEnterLevel(lvl);
              } else {
                const target = LEVELS.find((l) => l.id === lvl);
                if (target) setActiveWorldId(target.worldId);
                navigate('island');
              }
            }}
            onResetProgress={handleResetProgress}
          />
        )}

        {screen === 'parents' && (
          <ParentInfoScreen
            language={progress.language}
            onBack={() =>
              navigate(previousScreen === 'parents' ? 'welcome' : previousScreen)
            }
          />
        )}
      </main>

      {/* In-Game Settings Modal */}
      <SettingsModal
        open={settingsOpen}
        language={progress.language}
        ageGroup={progress.ageGroup}
        character={progress.character}
        soundEnabled={progress.soundEnabled}
        voiceEnabled={progress.voiceEnabled}
        storyPace={progress.storyPace}
        onClose={() => setSettingsOpen(false)}
        onChangeLanguage={(lang) => {
          soundFx.click(progress.soundEnabled);
          setProgress((prev) => ({ ...prev, language: lang }));
        }}
        onChangeAgeGroup={(age) => {
          soundFx.click(progress.soundEnabled);
          setProgress((prev) => ({ ...prev, ageGroup: age }));
        }}
        onChangeCharacter={handleSelectCharacter}
        onToggleSound={() =>
          setProgress((prev) => {
            const next = !prev.soundEnabled;
            if (next) soundFx.click(true);
            return { ...prev, soundEnabled: next };
          })
        }
        onToggleVoice={handleToggleVoiceEnabled}
        onChangePace={handleChangePace}
      />
    </div>
  );
}
