import { Language } from '../types/game';

export const UI_TEXT = {
  brandTitle: { en: 'AWALIM', ar: 'عوالم' },
  brandDual: { en: 'AWALIM | عوالم', ar: 'عوالم | AWALIM' },
  tagline: { en: 'Every Choice Shapes a World.', ar: 'كل اختيار يصنع عالماً.' },
  welcomeSub: {
    en: 'Welcome to AWALIM. Your adventure begins with one choice.',
    ar: 'مرحباً بكم في عوالم. مغامرتك تبدأ باختيار واحد.',
  },
  portalDiscovery: {
    en: 'Alma and Yasser discovered a shimmering portal deep inside the twilight forest.',
    ar: 'اكتشف ألما وياسر بوابة مضيئة في أعماق غابة الشفق السحرية.',
  },
  nav: {
    home: { en: 'Portal', ar: 'البوابة' },
    worlds: { en: 'Worlds', ar: 'العوالم' },
    island: { en: 'Friendship Island', ar: 'جزيرة الصداقة' },
    progress: { en: 'Satchel & Log', ar: 'الحقيبة والسجل' },
    parents: { en: 'Parents', ar: 'للوالدين' },
    settings: { en: 'Settings', ar: 'الإعدادات' },
  },
  welcomeActions: {
    startAdventure: { en: 'Start Adventure', ar: 'ابدأ المغامرة' },
    chooseCharacter: { en: 'Choose Character', ar: 'اختر الشخصية' },
    selectLanguage: { en: 'Select Language', ar: 'اختر اللغة' },
    parentInfo: { en: 'Parent Information', ar: 'معلومات للوالدين' },
    listenIntro: { en: 'Listen to Storyteller', ar: 'استمع إلى الراوي' },
  },
  voiceControls: {
    play: { en: 'Play', ar: 'تشغيل' },
    pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
    resume: { en: 'Resume', ar: 'استئناف' },
    replay: { en: 'Replay', ar: 'إعادة' },
    skip: { en: 'Skip', ar: 'تخطي' },
    nextScene: { en: 'Continue', ar: 'متابعة' },
    paceLabel: { en: 'Pace', ar: 'السرعة' },
    paceSlow: { en: 'Gentle', ar: 'هادئ' },
    paceNormal: { en: 'Natural', ar: 'طبيعي' },
    paceFast: { en: 'Brisk', ar: 'سريع' },
    voiceNarration: { en: 'Voice Acting & Narration', ar: 'الأداء الصوتي والسرد' },
    voiceOn: { en: 'Voice On', ar: 'الصوت مفعّل' },
    voiceMuted: { en: 'Subtitles Only', ar: 'ترجمة نصية فقط' },
    speakingNow: { en: 'Speaking', ar: 'يتحدث الآن' },
    pausedNow: { en: 'Paused', ar: 'متوقف مؤقتاً' },
  },
  characterScreen: {
    title: { en: 'Choose Your Lead Explorer', ar: 'اختر بطل المغامرة الرئيسي' },
    subtitle: {
      en: 'Alma and Yasser explore AWALIM together. Pick who leads—your partner stays right beside you!',
      ar: 'يستكشف ألما وياسر عوالم معاً. اختر القائد—وسيبقى رفيقك بجانبك في كل مشهد!',
    },
    dragHint: {
      en: 'Drag in the 3D scene to inspect Alma and Yasser',
      ar: 'اسحب في المشهد ثلاثي الأبعاد لتدوير ألما وياسر',
    },
    continueBtn: { en: 'Begin Journey Together', ar: 'ابدآ الرحلة معاً' },
    alma: {
      name: { en: 'Alma', ar: 'ألما' },
      role: { en: 'Thoughtful Storyteller', ar: 'راوية عطوفة' },
      personality: {
        en: 'Warm, curious, and attentive to how others feel. Always ready with a kind word.',
        ar: 'دافئة، فضولية، ومهتمة بمشاعر الآخرين. مستعدة دائماً بكلمة طيبة.',
      },
      outfit: {
        en: 'Cream jacket · Pink ribbon & sneakers · Purple-pink pack',
        ar: 'سترة كريمية · شريط وردي وحذاء وردي · حقيبة بنفسجية',
      },
    },
    yasser: {
      name: { en: 'Yasser', ar: 'ياسر' },
      role: { en: 'Curious Pathfinder', ar: 'مستكشف واثق' },
      personality: {
        en: 'Confident, encouraging, and ready to unite friends to solve problems together.',
        ar: 'واثق، مشجع، ومستعد لتوحيد الأصدقاء وحل التحديات معاً.',
      },
      outfit: {
        en: 'Blue jacket · Golden scarf · Adventure goggles & brown boots',
        ar: 'سترة زرقاء · وشاح ذهبي · نظارات مغامرة وحذاء بني',
      },
    },
    selectedLabel: { en: 'Lead Explorer', ar: 'القائد المختار' },
  },
  setupScreen: {
    title: { en: 'Language & Age Group', ar: 'اللغة والفئة العمرية' },
    subtitle: {
      en: 'Personalize voice language and safe real-world quests. No account needed.',
      ar: 'خصّص لغة الصوت والمهمات الواقعية الآمنة. لا حاجة لإنشاء حساب.',
    },
    languageLabel: { en: 'Preferred Language', ar: 'اللغة المفضلة' },
    ageLabel: { en: 'Explorer Age Group', ar: 'الفئة العمرية للمستكشف' },
    age710Title: { en: 'Ages 7–10', ar: 'الأعمار 7–10 سنوات' },
    age710Desc: {
      en: 'Playful stories about welcoming friends, sharing tasks, and everyday kindness.',
      ar: 'قصص لطيفة حول الترحيب بالأصدقاء ومشاركة المهام واللطف اليومي.',
    },
    age1115Title: { en: 'Ages 11–15', ar: 'الأعمار 11–15 سنة' },
    age1115Desc: {
      en: 'Reflective stories about inclusion, teamwork leadership, and supporting others safely.',
      ar: 'قصص واعية حول الاحتواء والعمل الجماعي ومساندة الآخرين بأمان.',
    },
    soundLabel: { en: 'Cozy Story Chimes', ar: 'الأصوات السحرية الهادئة' },
    soundOn: { en: 'On', ar: 'مفعّل' },
    soundOff: { en: 'Muted', ar: 'صامت' },
    privacyPromise: {
      en: 'Guest Play Only · Progress stays locally on this device · Zero personal data collected',
      ar: 'لعب للضيوف فقط · التقدم يُحفظ محلياً على جهازك · لا يتم جمع أي بيانات شخصية',
    },
    enterWorldsBtn: { en: 'Open the World Portals', ar: 'افتح بوابات العوالم' },
  },
  worldsScreen: {
    title: { en: 'Three Magical Worlds', ar: 'ثلاثة عوالم سحرية' },
    subtitle: {
      en: 'Step through Friendship Island or Truth City to play Alma and Yasser’s animated adventure. Forest of Choices is currently locked.',
      ar: 'اعبر بوابة جزيرة الصداقة أو مدينة الحقيقة لتعيش مغامرة ألما وياسر المتحركة. غابة الاختيارات مقفلة حالياً.',
    },
    playableTag: { en: 'Playable World · 3 Chapters', ar: 'عالم قابل للعب · 3 فصول' },
    playableTagTwo: { en: 'Playable World · 2 Chapters', ar: 'عالم قابل للعب · فصلان' },
    comingSoonTag: { en: 'Playable Now', ar: 'متاح للعب الآن' },
    lockedTag: { en: 'Locked · Unavailable', ar: 'مقفل · غير متاح' },
    lockedLabel: { en: 'Locked', ar: 'مقفل' },
    enterWorldBtn: { en: 'Step Into Friendship Island', ar: 'ادخل إلى جزيرة الصداقة' },
    enterWorld2Btn: { en: 'Step Into Truth City', ar: 'ادخل إلى مدينة الحقيقة' },
    enterWorld3Btn: { en: 'Locked', ar: 'مقفل' },
    lockedInfoBtn: { en: 'Locked', ar: 'مقفل' },
    world1: {
      name: { en: 'World 1: Friendship Island', ar: 'العالم 1: جزيرة الصداقة' },
      shortName: { en: 'Friendship Island', ar: 'جزيرة الصداقة' },
      theme: {
        en: 'Empathy, friendship, kindness, cooperation, and inclusion.',
        ar: 'التعاطف، الصداقة، اللطف، التعاون، والاحتواء.',
      },
      desc: {
        en: 'Cherry blossom meadows, turquoise waterfalls, and lantern villages waiting to be restored.',
        ar: 'مروج أزهار الكرز والشلالات الفيروزية وقرية الفوانيس بانتظار عودة الدفء والنور.',
      },
    },
    world2: {
      name: { en: 'World 2: Truth City', ar: 'العالم 2: مدينة الحقيقة' },
      shortName: { en: 'Truth City', ar: 'مدينة الحقيقة' },
      theme: {
        en: 'Critical thinking, exposing rumors, honesty, and digital awareness.',
        ar: 'التفكير النقدي، كشف الشائعات، الصدق، والوعي الرقمي.',
      },
      desc: {
        en: 'A twilight library citadel where Alma and Yasser uncover facts, clear rumors, and stop digital tricks.',
        ar: 'قلعة مكتبات شفقية يكشف فيها ألما وياسر الحقائق ويدحضون الشائعات ويحمون الخصوصية.',
      },
    },
    world3: {
      name: { en: 'World 3: Forest of Choices', ar: 'العالم 3: غابة الاختيارات' },
      shortName: { en: 'Forest of Choices', ar: 'غابة الاختيارات' },
      theme: {
        en: 'Confidence, overcoming fear, and responsible decision-making.',
        ar: 'الثقة بالنفس، التغلب على الخوف، والقرارات المسؤولة.',
      },
      desc: {
        en: 'Golden canopy treehouses and forest crossroads. This world is currently locked and cannot be entered yet.',
        ar: 'بيوت شجرية ذهبية ومفترقات غابات. هذا العالم مقفل حالياً ولا يمكن دخوله بعد.',
      },
    },
    futureModalTitle: { en: 'World Overview', ar: 'نظرة على العالم' },
    futureModalBody: {
      en: 'Every world in AWALIM animates the full outcome of your choices.',
      ar: 'كل عالم في عوالم يعرض النتيجة المتحركة الكاملة لاختياراتك.',
    },
    close: { en: 'Close', ar: 'إغلاق' },
  },
  islandScreen: {
    title: { en: 'Friendship Island', ar: 'جزيرة الصداقة' },
    exploreHint: {
      en: 'Walk together with WASD / Arrows or click the path · Click glowing crystals or villagers to begin',
      ar: 'تحرّك معاً بالأسهم أو بالضغط على الممر · اضغط على البلورات المضيئة أو السكان للبدء',
    },
    enterLevel: { en: 'Begin Chapter', ar: 'ابدأ الفصل' },
    replayLevel: { en: 'Revisit Chapter', ar: 'أعد عيش الفصل' },
    lockedLevel: { en: 'Restore previous chapter first', ar: 'أكمل الفصل السابق لفتح الطريق' },
    levelPrefix: { en: 'Chapter', ar: 'الفصل' },
    restoredLabel: { en: 'Restored', ar: 'أُعيد نوره' },
    discoveries: { en: 'World Wonders', ar: 'عجائب الجزيرة' },
    restorationProgress: { en: 'Island Light', ar: 'نور الجزيرة' },
    hidePanel: { en: 'Hide Chapters', ar: 'إخفاء الفصول' },
    showPanel: { en: 'Show Chapters', ar: 'عرض الفصول' },
  },
  storyScreen: {
    nextBeat: { en: 'Continue Scene', ar: 'متابعة المشهد' },
    exploreResidentsPrompt: {
      en: 'Click villagers or glowing clues in the 3D scene to talk, then choose how Alma & Yasser respond:',
      ar: 'اضغط على الشخصيات أو الأدلة في المشهد للتحدث معهم، ثم اختر كيف يتصرف ألما وياسر:',
    },
    backToIsland: { en: 'Return to World Map', ar: 'العودة إلى العالم' },
    cluesChecked: { en: 'Voices Heard', ar: 'أصوات سمعتها' },
    narratorLabel: { en: 'Storyteller', ar: 'الراوي' },
  },
  consequenceScreen: {
    title: { en: 'The Story Unfolds', ar: 'تطوّر القصة' },
    nextSceneBtn: { en: 'Continue Scene', ar: 'متابعة المشهد' },
    worldChangedTitle: { en: 'How the World Responded', ar: 'كيف تفاعَل العالم مع قرارك' },
    feelingReflectionTitle: { en: 'Heart of the Story', ar: 'جوهر القصة' },
    itemCollectedTitle: { en: 'Magical Item Placed in Satchel', ar: 'أداة سحرية جديدة في الحقيبة' },
    tryAnotherBtn: { en: 'Rewind & Try Another Path', ar: 'أعد المشهد وجرّب مساراً آخر' },
    continueMissionBtn: { en: 'Carry the Story Into Today', ar: 'انقل القصة إلى يومك الواقعي' },
    starsEarnedLabel: { en: 'Kindness Stars', ar: 'نجوم اللطف' },
  },
  missionScreen: {
    title: { en: 'Keep the Magic Alive Today', ar: 'واصل سحر القصة اليوم' },
    coreMissionLabel: { en: 'Your Real-World Story Quest', ar: 'مهمتك القصصية في العالم الحقيقي' },
    personalizedLabel: { en: 'Personalized Adventure Match', ar: 'مهمة مخصصة لمغامرتك' },
    aiSourceLive: { en: 'AI-Assisted Curated Match', ar: 'توصية ذكية من المكتبة الآمنة' },
    aiSourceSim: {
      en: 'Prototype Simulation (Rule-Based Matcher)',
      ar: 'محاكاة نموذجية (نظام التوصية القائم على القواعد)',
    },
    loadingText: {
      en: 'Choosing a safe quest from the AWALIM storybook library...',
      ar: 'جارٍ اختيار مهمة آمنة من مكتبة قصص عوالم...',
    },
    safetyReminder: { en: 'Safe Adventure Tip', ar: 'نصيحة أمان للمغامر' },
    acceptBtn: { en: 'Accept Quest & Open Path Forward', ar: 'اقبل المهمة وافتح الطريق للأمام' },
    completedTodayBtn: { en: 'I Lived This Kindness Today! (+1 Bonus Star)', ar: 'عشتُ هذا اللطف اليوم! (+1 نجمة إضافية)' },
    acceptedFeedback: {
      en: 'Quest added to your Explorer Log! Your kindness shapes the real world too.',
      ar: 'تمت إضافة المهمة إلى سجل المغامرة! لطفك يصنع عالماً أجمل في الواقع أيضاً.',
    },
    returnIslandBtn: { en: 'Continue Exploring This World', ar: 'تابع استكشاف هذا العالم' },
    viewProgressBtn: { en: 'Open Explorer Satchel & Log', ar: 'افتح الحقيبة وسجل المغامرة' },
    worldCompleteTitle: { en: 'Both Playable Worlds Shine Bright!', ar: 'العالمان المتاحان يشرقان بالنور!' },
    worldCompleteDesc: {
      en: 'Alma and Yasser restored harmony across Friendship Island and Truth City!',
      ar: 'أعاد ألما وياسر الانسجام عبر جزيرة الصداقة ومدينة الحقيقة!',
    },
  },
  progressScreen: {
    title: { en: 'Explorer Satchel & Story Log', ar: 'حقيبة المستكشف وسجل القصة' },
    subtitle: {
      en: 'Collected magical keepsakes, restored chapters across Friendship Island and Truth City, and earned badges.',
      ar: 'التذكارات السحرية التي جمعتها، والفصول المضاءة في جزيرة الصداقة ومدينة الحقيقة، وأوسمة المغامرة.',
    },
    totalStars: { en: 'Kindness Stars', ar: 'نجوم اللطف' },
    levelsCompleted: { en: 'Chapters Restored', ar: 'الفصول المضاءة' },
    badgesEarned: { en: 'Badges Earned', ar: 'الأوسمة المكتسبة' },
    discoveriesFound: { en: 'Wonders Found', ar: 'العجائب المكتشفة' },
    satchelTitle: { en: 'Magical Keepsakes Collected', ar: 'التذكارات السحرية المجمّعة' },
    worldRewardTitle: { en: 'AWALIM Guardian Crown', ar: 'تاج حارس عوالم' },
    worldRewardUnlocked: {
      en: 'Unlocked — Friendship Island and Truth City shine with restored empathy, teamwork, and truth!',
      ar: 'تم الفتح — جزيرة الصداقة ومدينة الحقيقة تتوهجان بالتعاطف والعمل الجماعي والصدق!',
    },
    worldRewardLocked: {
      en: 'Restore all 5 playable chapters across Friendship Island and Truth City to unlock the AWALIM Guardian Crown.',
      ar: 'أعد النور لجميع الفصول الخمسة المتاحة في جزيرة الصداقة ومدينة الحقيقة لفتح تاج حارس عوالم.',
    },
    outcomesExplored: { en: 'Story Paths Explored', ar: 'المسارات المستكشفة' },
    resetBtn: { en: 'Start Fresh Adventure', ar: 'ابدأ مغامرة جديدة' },
    resetConfirmTitle: { en: 'Start a Fresh Adventure?', ar: 'هل تريد بدء مغامرة جديدة؟' },
    resetConfirmBody: {
      en: 'This clears your locally saved chapters, magical items, and badges on this device.',
      ar: 'سيؤدي هذا إلى مسح الفصول والأدوات السحرية والأوسمة المحفوظة محلياً على هذا الجهاز.',
    },
    confirmReset: { en: 'Yes, Reset', ar: 'نعم، ابدأ من جديد' },
    cancel: { en: 'Cancel', ar: 'إلغاء' },
  },
  parentScreen: {
    title: { en: 'Parent & Educator Information', ar: 'معلومات للوالدين والمربين' },
    subtitle: {
      en: 'AWALIM is a voice-acted, story-driven 3D adventure designed with child safety and emotional empathy at its heart.',
      ar: 'عوالم هي مغامرة قصصية تفاعلية ثلاثية الأبعاد بأداء صوتي دافئ، صُممت لسلامة الطفل ونموه العاطفي.',
    },
    objectivesTitle: { en: 'Story-First Educational Design', ar: 'تصميم تربوي قائم على القصة' },
    safetyTitle: { en: 'Child Safety & Privacy Protections', ar: 'حماية سلامة الطفل وخصوصيته' },
    aiTitle: { en: 'Safe AI-Assisted Personalization', ar: 'تخصيص ذكي وآمن للمهمات' },
    accessTitle: { en: 'Future Access Model', ar: 'نموذج الوصول المستقبلي' },
    objectivesList: {
      en: [
        'Experiential Storytelling (Not a Quiz): Children guide Alma and Yasser through voiced 3D scenes, listen to residents, and watch every choice animate across the world.',
        'World 1 — Friendship Island (Chapters 1–3): Practicing empathy, welcoming someone sitting apart, combining teamwork strengths, and standing beside a hurt friend.',
        'World 2 — Truth City (Chapters 4–5): Checking facts before spreading rumors and protecting privacy against deceptive digital messages.',
        'World 3 — Forest of Choices (Locked): Upcoming realm focused on overcoming fear, confidence, and responsible choices.',
      ],
      ar: [
        'سرد قصصي تفاعلي (وليس اختباراً): يوجّه الأطفال ألما وياسر عبر مشاهد ثلاثية الأبعاد مسموعة، ويشاهدون نتيجة كل قرار تتحرك أمامهم في العالم.',
        'العالم 1 — جزيرة الصداقة (الفصول 1–3): ممارسة التعاطف، واحتواء من يشعر بالوحدة، والعمل الجماعي، ومساندة الصديق.',
        'العالم 2 — مدينة الحقيقة (الفصول 4–5): التحقق من الدليل قبل تصديق الشائعات وحماية الخصوصية من الرسائل الرقمية الخادعة.',
        'العالم 3 — غابة الاختيارات (مقفل): عالم قادم يركز على التغلب على الخوف، وبناء الثقة، والقرارات المسؤولة.',
      ],
    },
    safetyList: {
      en: [
        'Guest Play Only — no account registration, login, or public profiles.',
        'Zero personal data collection — never asks for names, emails, addresses, or phone numbers.',
        'No public chat, no interaction with strangers, and no external links during gameplay.',
        'No camera, microphone, or GPS location tracking.',
        'Progress is stored strictly locally on the child’s device.',
      ],
      ar: [
        'لعب للضيوف فقط — بدون إنشاء حساب أو تسجيل دخول أو ملفات تعريف عامة.',
        'عدم جمع أي بيانات شخصية — لا يُطلب اسم الطفل أو بريده أو عنوانه أو رقم هاتفه أبداً.',
        'لا توجد دردشة عامة، ولا تواصل مع غرباء، ولا روابط خارجية أثناء اللعب.',
        'لا وصول للكاميرا أو الميكروفون أو تتبع الموقع الجغرافي.',
        'يُحفظ التقدم محلياً على جهاز الطفل فقط.',
      ],
    },
    aiDesc: {
      en: 'AWALIM never allows open-ended AI chat with children. Personalization selects strictly from a pre-reviewed, age-grouped library of safe real-world adventures based on age group (7–10 or 11–15), restored chapters, and story choices. When a live AI curator is unavailable, a transparent rule-based Prototype Simulation handles selection.',
      ar: 'لا تسمح عوالم أبداً بمحادثات ذكاء اصطناعي مفتوحة مع الأطفال. يقتصر التخصيص على اختيار مهمات من مكتبة معتمدة ومراجعة مسبقاً للفئة العمرية (7–10 أو 11–15) بناءً على الفصول والاختيارات. وعند عدم توفر خدمة الذكاء الاصطناعي المباشرة، تعمل محاكاة نموذجية قائمة على القواعد بشفافية تامة.',
    },
    accessDesc: {
      en: 'Friendship Island (3 chapters) and Truth City (2 chapters) are freely playable now with zero manipulative purchase prompts. Forest of Choices remains locked until its release.',
      ar: 'جزيرة الصداقة (3 فصول) ومدينة الحقيقة (فصلان) متاحان للعب مجاناً الآن دون أي محفزات شراء مضللة، وتبقى غابة الاختيارات مقفلة حتى إطلاقها.',
    },
    backBtn: { en: 'Back to Adventure', ar: 'العودة إلى المغامرة' },
  },
  magicalItems: {
    blossom_charm: {
      name: { en: 'Blossom Ribbon Charm', ar: 'تعويذة شريط الكرز' },
      desc: {
        en: 'Glows soft pink whenever friends welcome someone new.',
        ar: 'تتوهج بالوردي الدافئ كلما رحّب الأصدقاء بصديق جديد.',
      },
    },
    harmony_rune: {
      name: { en: 'Harmony Bridge Rune', ar: 'حجر انسجام الجسر' },
      desc: {
        en: 'A golden stone carved with twin currents that remember teamwork.',
        ar: 'حجر ذهبي منقوش بتيارين يرمزان لقوة العمل الجماعي.',
      },
    },
    starlight_lantern: {
      name: { en: 'Zaid’s Starlight Lantern', ar: 'فانوس زيد النجمي' },
      desc: {
        en: 'A miniature wooden lantern whose warm flame shines for courage and kindness.',
        ar: 'فانوس خشبي صغير يتوهج نوره الدافئ رمزاً للشجاعة واللطف.',
      },
    },
    truth_compass: {
      name: { en: 'Golden Fact Lens', ar: 'عدسة الحقيقة الذهبية' },
      desc: {
        en: 'Shines clear aqua whenever someone seeks real proof before believing a rumor.',
        ar: 'تتوهج بالفيروزي الصافي كلما بحث أحدهم عن الدليل قبل تصديق الشائعة.',
      },
    },
    truth_shield_charm: {
      name: { en: 'Truth Keeper Shield', ar: 'درع حارس الصدق' },
      desc: {
        en: 'A shimmering aqua amulet celebrating wise and safe digital choices.',
        ar: 'تميمة فيروزية متلألئة تحتفي بالاختيارات الرقمية الحكيمة والآمنة.',
      },
    },
    harmony_leaf: {
      name: { en: 'Golden Olive Leaf', ar: 'ورقة الوفاق الذهبية' },
      desc: {
        en: 'Glows warmly whenever two friends listen and rebuild peace.',
        ar: 'تتوهج بدفء كلما أنصت صديقان وأعادا بناء السلام بينهما.',
      },
    },
    canopy_seed: {
      name: { en: 'Starbloom Canopy Seed', ar: 'بذرة المظلة النجمية' },
      desc: {
        en: 'A radiant golden seed that blooms whenever courage and responsibility meet.',
        ar: 'بذرة ذهبية مشرقة تزهر كلما التقت الشجاعة بالمسؤولية.',
      },
    },
  },
  badges: {
    empathy_heart: {
      title: { en: 'Empathy Heart', ar: 'قلب متعاطف' },
      desc: { en: 'Restored Lina’s smile and brought her into the circle.', ar: 'أعدت ابتسامة لينا وأدخلتها في دائرة الأصدقاء.' },
    },
    bridge_builder: {
      title: { en: 'Bridge Builder', ar: 'بنّاء الجسور' },
      desc: { en: 'United Sami, Noor, and Tariq to rebuild the waterfall bridge.', ar: 'وحّدت سامي ونور وطارق لإعادة بناء جسر الشلال.' },
    },
    courageous_friend: {
      title: { en: 'Courageous Friend', ar: 'صديق شجاع' },
      desc: { en: 'Stood beside Zaid and brought Elder Haleema to help.', ar: 'وقفت بجانب زيد واستعنت بالجدة حليمة للمساعدة.' },
    },
    truth_seeker: {
      title: { en: 'Truth Seeker', ar: 'باحث عن الحقيقة' },
      desc: { en: 'Cleared Rami’s name with proof and stopped a false rumor.', ar: 'برّأت رامي بالدليل وأوقفت شائعة ظالمة.' },
    },
    digital_guardian: {
      title: { en: 'Digital Guardian', ar: 'حارس الأمان الرقمي' },
      desc: { en: 'Protected private codes and brought the tricky scroll to Inspector Nabil.', ar: 'حميت الرموز الخاصة وأظهرت اللفافة للمفتش نبيل.' },
    },
    peacemaker: {
      title: { en: 'Forest Peacemaker', ar: 'صانع السلام' },
      desc: { en: 'Helped Joud and Faris listen to each other and reunite.', ar: 'ساعدت جود وفارس على الإنصات والمصالحة.' },
    },
    canopy_keeper: {
      title: { en: 'Canopy Guardian', ar: 'حارس المظلة' },
      desc: { en: 'Encouraged Malak, cleared the stream, and bloomed the Great Tree.', ar: 'شجعت ملاك وفتحت الجدول وأزهرت الشجرة العظيمة.' },
    },
    island_explorer: {
      title: { en: 'World Explorer', ar: 'مستكشف العوالم' },
      desc: { en: 'Discovered magical wonders across the three worlds.', ar: 'اكتشفت عجائب سحرية في أرجاء العوالم الثلاثة.' },
    },
    curious_listener: {
      title: { en: 'Curious Listener', ar: 'مستمع فضولي' },
      desc: { en: 'Spoke with residents to understand the whole story.', ar: 'تحدثت مع السكان لتفهم القصة كاملة.' },
    },
    mission_hero: {
      title: { en: 'Real-World Hero', ar: 'بطل العالم الحقيقي' },
      desc: { en: 'Carried AWALIM’s kindness into real life today.', ar: 'نقلت لطف عوالم إلى حياتك الواقعية اليوم.' },
    },
  },
};

export function t(obj: { en: string; ar: string }, lang: Language): string {
  return obj[lang];
}
