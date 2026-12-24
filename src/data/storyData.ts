import { CharacterId, IslandHotspotInfo, LevelDefinition, LocalizedText } from '../types/game';

export const ISLAND_DISCOVERY_SPOTS: IslandHotspotInfo[] = [
  {
    id: 'cherry_tree',
    worldId: 1,
    title: { en: 'Ancient Blossom Tree', ar: 'شجرة الكرز العتيقة' },
    description: {
      en: 'Its pink petals shimmer brightest when everyone feels welcome.',
      ar: 'تتألق بتلاتها الوردية بأجمل نور عندما يشعر الجميع بالترحيب.',
    },
  },
  {
    id: 'waterfall',
    worldId: 1,
    title: { en: 'Turquoise Memory Falls', ar: 'شلالات الذكريات الفيروزية' },
    description: {
      en: 'Crystal water rushes beneath the broken stone arch, waiting for teamwork.',
      ar: 'تتدفق المياه الفيروزية تحت القوس المكسور بانتظار روح التعاون.',
    },
  },
  {
    id: 'cottage',
    worldId: 1,
    title: { en: 'Elder Haleema’s Lantern Cottage', ar: 'كوخ الجدة حليمة المضيء' },
    description: {
      en: 'Warm golden light welcomes every villager who needs a safe harbor.',
      ar: 'يرحب الضوء الذهبي الدافئ بكل طفل يبحث عن الأمان والرعاية.',
    },
  },
  {
    id: 'astrolabe_tower',
    worldId: 2,
    title: { en: 'Celestial Astrolabe Spire', ar: 'برج الأسطرلاب السماوي' },
    description: {
      en: 'Its golden rings spin smoothly whenever citizens seek facts before spreading rumors.',
      ar: 'تدور حلقاته الذهبية بانسجام كلما تحقق المواطنون من الحقائق قبل نشر الشائعات.',
    },
  },
  {
    id: 'truth_fountain',
    worldId: 2,
    title: { en: 'Fountain of Clear Proof', ar: 'نافورة البرهان الصافي' },
    description: {
      en: 'Aqua ripples wash away floating rumors when honest evidence is shared kindly.',
      ar: 'تمحو تموجاتها الفيروزية الشائعات العائمة عندما تُعرض الأدلة الصادقة بلطف.',
    },
  },
  {
    id: 'great_canopy_tree',
    worldId: 3,
    title: { en: 'Great Golden Canopy Treehouse', ar: 'بيت الشجرة الذهبي العظيم' },
    description: {
      en: 'Every lantern window glows brighter when young explorers care for the forest and one another.',
      ar: 'تتوهج نوافذه المضيئة بقوة أكبر كلما اعتنى المستكشفون بالغابة وببعضهم البعض.',
    },
  },
  {
    id: 'whispering_falls',
    worldId: 3,
    title: { en: 'Canopy Overlook Stream', ar: 'جدول إطلالة المظلة' },
    description: {
      en: 'Where both forest trails meet again beneath golden sunlight.',
      ar: 'حيث يلتقي مسارا الغابة معاً من جديد تحت نور الشمس الذهبي.',
    },
  },
];

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    worldId: 1,
    chapterLabel: { en: 'Chapter 1', ar: 'الفصل الأول' },
    title: { en: 'The Lonely Friend', ar: 'الصديق الوحيد' },
    locationName: { en: 'Cherry Blossom Meadow', ar: 'مرج أزهار الكرز' },
    objective: { en: 'Empathy and Inclusion', ar: 'التعاطف والاحتواء' },
    objectiveKey: 'empathy',
    teaser: {
      en: 'A quiet girl watches from the bench while others play near the fountain.',
      ar: 'فتاة هادئة تراقب من المقعد بينما يلعب الآخرون قرب النافورة.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c1_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `${leadName.en} and ${companionName.en} step into Cherry Blossom Meadow, where laughter echoes around a crystal fountain.`,
          ar: `يدخل ${leadName.ar} و${companionName.ar} إلى مرج أزهار الكرز، حيث تتعالى الضحكات حول النافورة.`,
        },
        cameraFocus: 'wide',
        npcMood: 'sad',
      },
      {
        id: 'c1_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `Look by the wooden bench! That girl has been watching the game all alone.`,
          ar: `انظر عند المقعد الخشبي! تلك الفتاة تراقب اللعبة بمفردها منذ وقت طويل.`,
        },
        cameraFocus: 'npc',
        npcMood: 'sad',
      },
      {
        id: 'c1_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s talk with everyone here first so we understand how she’s feeling.`,
          ar: `لنتحدث مع من هنا أولاً حتى نفهم شعورها وما حدث.`,
        },
        cameraFocus: 'lead',
        npcMood: 'sad',
      },
    ],
    hotspots: [
      {
        id: 'lina',
        objectKey: 'level1_lina',
        voiceRole: 'girl_npc',
        label: { en: 'Talk to Lina', ar: 'تحدّث مع لينا' },
        speaker: { en: 'Lina', ar: 'لينا' },
        dialogue: {
          en: 'I just arrived today. Everyone already knows the game, and I’m scared they won’t want me to join.',
          ar: 'وصلتُ اليوم فقط. الجميع يعرف اللعبة، وأخاف ألا يرغبوا بانضمامي.',
        },
      },
      {
        id: 'players',
        objectKey: 'level1_group',
        voiceRole: 'girl_npc',
        label: { en: 'Talk to Maya', ar: 'تحدّث مع مايا' },
        speaker: { en: 'Maya', ar: 'مايا' },
        dialogue: {
          en: 'Oh! We didn’t notice someone new was sitting alone. We’d love another friend on our team!',
          ar: 'أوه! لم ننتبه لوجود صديقة جديدة تجلس وحدها. سيسعدنا انضمامها إلينا!',
        },
      },
      {
        id: 'lantern',
        objectKey: 'level1_lantern',
        voiceRole: 'narrator',
        label: { en: 'Check Lantern', ar: 'تأمل الفانوس' },
        speaker: { en: 'Meadow Whisper', ar: 'همسة المرج' },
        dialogue: {
          en: 'This lantern shines brighter whenever a circle opens wide enough for one more friend.',
          ar: 'يضيء هذا الفانوس بقوة أكبر كلما اتسعت دائرة اللعب لصديق جديد.',
        },
      },
    ],
    momentPrompt: {
      en: 'What do Alma and Yasser say next?',
      ar: 'ماذا يقول ألما وياسر الآن؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“Lina, Maya’s team wants you to play! Come walk over with us!”',
          ar: '«لينا، فريق مايا يرحب بكِ! تعالي معنا وسنقدمكِ لهم!»',
        },
        intentionTag: { en: 'Invite Lina together', ar: 'دعوة لينا معاً' },
        decisionTrait: 'empathetic',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c1_a1',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Lina', ar: 'لينا' },
            text: {
              en: 'Really? Walking over with you both makes it so much less scary!',
              ar: 'حقاً؟ السير معكما يجعل الأمر أقل خوفاً بكثير!',
            },
            cameraFocus: 'npc',
            npcMood: 'happy',
          },
          {
            id: 'c1_a2',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Maya waves cheerfully as Lina joins the fountain circle, and the cherry blossoms shimmer bright pink!',
              ar: 'تلوّح مايا ببهجة بينما تنضم لينا للدائرة، وتتوهج أزهار الكرز باللون الوردي المشرق!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'Lina joins the fountain circle, meadow lanterns glow gold, and the northern waterfall path opens!',
          ar: 'انضمت لينا إلى الدائرة، وأضاءت الفوانيس بالذهب، وانفتح الممر نحو الشلال!',
        },
        emotionalReflection: {
          en: 'Walking beside Lina removed the hardest step—entering a new group all alone.',
          ar: 'مرافقة لينا أزالت أصعب شعور، وهو التقدم نحو مجموعة جديدة وحدها.',
        },
        starsAwarded: 3,
        badgeId: 'empathy_heart',
        magicalItem: {
          id: 'blossom_charm',
          name: { en: 'Blossom Ribbon Charm', ar: 'تعويذة شريط الكرز' },
          description: {
            en: 'Glows soft pink whenever friends welcome someone new.',
            ar: 'تتوهج بالوردي الدافئ كلما رحّب الأصدقاء بصديق جديد.',
          },
        },
      },
      {
        key: 'C',
        actionLine: {
          en: '“Let’s sit beside Lina for a moment and listen to how she feels.”',
          ar: '«دعنا نجلس بجانب لينا لحظة ونستمع إلى ما تشعر به.»',
        },
        intentionTag: { en: 'Listen gently first', ar: 'الاستماع بلطف أولاً' },
        decisionTrait: 'observant',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c1_c1',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Lina', ar: 'لينا' },
            text: {
              en: 'Thank you for sitting with me and listening. Now I feel brave enough to go say hello!',
              ar: 'شكراً لجلوسكما واستماعكما لي. الآن أشعر بالشجاعة لأذهب وألقي التحية!',
            },
            cameraFocus: 'npc',
            npcMood: 'happy',
          },
          {
            id: 'c1_c2',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Together they stroll to the fountain, where Maya welcomes Lina with open arms.',
              ar: 'يمشون معاً نحو النافورة حيث تستقبل مايا لينا بابتسامة وترحيب كبير.',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'Lina enters the game smiling, blossoms brighten, and the path to Crystal Waterfall unlocks!',
          ar: 'انضمت لينا مبتسمة، وتوهجت الأزهار، وانفتح الطريق إلى الشلال الفيروزي!',
        },
        emotionalReflection: {
          en: 'Patient listening gave Lina confidence to step forward at her own pace.',
          ar: 'الإصغاء الصبور منح لينا الثقة لتتقدم بالوتيرة التي تريحها.',
        },
        starsAwarded: 3,
        badgeId: 'empathy_heart',
        magicalItem: {
          id: 'blossom_charm',
          name: { en: 'Blossom Ribbon Charm', ar: 'تعويذة شريط الكرز' },
          description: {
            en: 'Glows soft pink whenever friends welcome someone new.',
            ar: 'تتوهج بالوردي الدافئ كلما رحّب الأصدقاء بصديق جديد.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: '“Maybe she wants space. Let’s keep walking down the path.”',
          ar: '«ربما تريد البقاء وحدها. هيا نتابع السير في الممر.»',
        },
        intentionTag: { en: 'Keep walking past', ar: 'متابعة السير بعيداً' },
        decisionTrait: 'hesitant',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c1_b1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'As Alma and Yasser walk away, Lina pulls her knees closer on the quiet bench.',
              ar: 'بينما يبتعد ألما وياسر، تنكمش لينا بصمت وحزن على المقعد الهادئ.',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
          {
            id: 'c1_b2',
            speaker: 'companion',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'The meadow lantern stays dim. Should Alma and Yasser rewind and reach out to Lina?',
              ar: 'بقي فانوس المرج خافتاً. هل يعود ألما وياسر للتواصل مع لينا؟',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'The meadow stays quiet—Lina is still hoping someone will notice her.',
          ar: 'بقي المرج هادئاً—ما زالت لينا تأمل أن يلتفت إليها صديق.',
        },
        emotionalReflection: {
          en: 'Walking past someone left out can make them feel invisible. You can rewind to see how kindness transforms the meadow!',
          ar: 'المرور دون الالتفات لمن يشعر بالوحدة يجعله يشعر أنه غير مرئي. يمكنك إعادة المشهد لترى أثر اللطف!',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'Invite someone to join an activity or make someone feel included today.',
      ar: 'ادعُ شخصاً للانضمام إلى نشاط أو اجعل شخصاً يشعر بأنه مرحّب به اليوم.',
    },
  },
  {
    id: 2,
    worldId: 1,
    chapterLabel: { en: 'Chapter 2', ar: 'الفصل الثاني' },
    title: { en: 'The Broken Bridge', ar: 'الجسر المكسور' },
    locationName: { en: 'Crystal Waterfall Crossing', ar: 'معبر الشلال الفيروزي' },
    objective: { en: 'Cooperation and Teamwork', ar: 'التعاون والعمل الجماعي' },
    objectiveKey: 'cooperation',
    teaser: {
      en: 'The bridge over the turquoise falls is broken while three builders talk over each other.',
      ar: 'الجسر فوق الشلال الفيروزي مكسور بينما يتجادل ثلاثة أصدقاء دون إصغاء.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c2_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `${leadName.en} and ${companionName.en} reach the turquoise river—only to find the stone bridge arch missing!`,
          ar: `يصل ${leadName.ar} و${companionName.ar} إلى النهر الفيروزي، ليجدا قوس الجسر مفقوداً وسط المياه!`,
        },
        cameraFocus: 'wide',
        npcMood: 'sad',
      },
      {
        id: 'c2_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `Sami, Noor, and Tariq are all talking at once! Let’s hear each person’s idea.`,
          ar: `سامي ونور وطارق يتحدثون جميعاً في وقت واحد! لنستمع لفكرة كل منهم.`,
        },
        cameraFocus: 'npc',
        npcMood: 'sad',
      },
      {
        id: 'c2_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s talk to Sami and Noor and check those glowing runes by the water.`,
          ar: `لنتحدث مع سامي ونور ونفحص هذه الأحجار المضيئة عند الضفة.`,
        },
        cameraFocus: 'lead',
        npcMood: 'sad',
      },
    ],
    hotspots: [
      {
        id: 'sami',
        objectKey: 'level2_sami',
        voiceRole: 'boy_npc',
        label: { en: 'Ask Sami', ar: 'اسأل سامي' },
        speaker: { en: 'Sami', ar: 'سامي' },
        dialogue: {
          en: 'I can lift the heavy base stones! I just need someone to guide where the glowing grooves lock in.',
          ar: 'أستطيع رفع الحجارة الثقيلة! لكني أحتاج لمن يوجهني إلى مكان تطابق الرموز.',
        },
      },
      {
        id: 'noor',
        objectKey: 'level2_noor',
        voiceRole: 'girl_npc',
        label: { en: 'Ask Noor & Tariq', ar: 'اسأل نور وطارق' },
        speaker: { en: 'Noor', ar: 'نور' },
        dialogue: {
          en: 'I know the aqua-and-gold rune pattern, and Tariq can hold the ropes steady if everyone listens!',
          ar: 'أنا أعرف ترتيب الرموز، وطارق يمسك الحبال بإحكام إذا توقفنا عن الجدال!',
        },
      },
      {
        id: 'bridge_stones',
        objectKey: 'level2_stones',
        voiceRole: 'narrator',
        label: { en: 'Inspect Runes', ar: 'افحص الرموز' },
        speaker: { en: 'Riverbank Clue', ar: 'دليل الضفة' },
        dialogue: {
          en: 'The Harmony Runes sparkle gently—heavy for one pair of hands, light when shared together.',
          ar: 'تتلألأ أحجار الانسجام—ثقيلة على يدين فقط، وخفيفة حين تتعاون الأيدي.',
        },
        collectibleItemId: 'bridge_clue',
      },
    ],
    momentPrompt: {
      en: 'How should Alma and Yasser help the builders?',
      ar: 'كيف يساعد ألما وياسر أصدقاء الضفة؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“Wait everyone—let’s combine Sami’s strength, Noor’s rune map, and Tariq’s ropes together!”',
          ar: '«تمهلوا جميعاً—لندمج قوة سامي ورموز نور وحبال طارق معاً!»',
        },
        intentionTag: { en: 'Unite the team', ar: 'توحيد الفريق' },
        decisionTrait: 'empathetic',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c2_a1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Noor guides the pattern, Sami lifts the keystone, and everyone locks the golden arch smoothly into place!',
              ar: 'توجّه نور الترتيب، ويرفع سامي الحجر الذهبي، ويثبت الجميع القوس معاً بانسجام تام!',
            },
            cameraFocus: 'prop',
            npcMood: 'happy',
          },
          {
            id: 'c2_a2',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Noor', ar: 'نور' },
            text: {
              en: 'The bridge glows gold above the waterfall! Working together built what none of us could alone!',
              ar: 'يتوهج الجسر بالذهب فوق الشلال! العمل معاً أنجز ما لم يستطعه أي منا بمفرده!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'The golden bridge locks into place over the waterfall, opening the path to Lantern Village!',
          ar: 'استقر الجسر الذهبي فوق الشلال، وانفتح الطريق نحو قرية الفوانيس!',
        },
        emotionalReflection: {
          en: 'Listening to each teammate turned frustration into harmony—every skill mattered.',
          ar: 'الاستماع لكل زميل حوّل الإحباط إلى انسجام، وكانت مهارة كل فرد ضرورية.',
        },
        starsAwarded: 3,
        badgeId: 'bridge_builder',
        magicalItem: {
          id: 'harmony_rune',
          name: { en: 'Harmony Bridge Rune', ar: 'حجر انسجام الجسر' },
          description: {
            en: 'A golden stone carved with twin currents that remember teamwork.',
            ar: 'حجر ذهبي منقوش بتيارين يرمزان لقوة العمل الجماعي.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: '“Step back, everyone! I’ll haul these heavy stones across myself!”',
          ar: '«ابتعدوا جميعاً! سأسحب هذه الحجارة الثقيلة بنفسي!»',
        },
        intentionTag: { en: 'Try alone', ar: 'المحاولة منفرداً' },
        decisionTrait: 'independent',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c2_b1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Without Noor’s guidance or Sami’s steady lift, the heavy stone wobbles and splashes back onto the bank.',
              ar: 'ودون توجيه نور أو مساعدة سامي، يتمايل الحجر الثقيل ويسقط عائداً إلى الضفة.',
            },
            cameraFocus: 'prop',
            npcMood: 'sad',
          },
          {
            id: 'c2_b2_out',
            speaker: 'npc',
            voiceRole: 'boy_npc',
            speakerName: { en: 'Sami', ar: 'سامي' },
            text: {
              en: 'You’re brave to try, friend—yet nobody has to carry a whole bridge alone. Ready to team up?',
              ar: 'أنت شجاع لمحاولتك—لكن لا أحد مضطر لحمل جسر كامل بمفرده. هل نتعاون الآن؟',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'The center arch remains missing—waiting for the whole team to work together.',
          ar: 'بقي القوس مفقوداً—بانتظار أن يتعاون الفريق معاً.',
        },
        emotionalReflection: {
          en: 'Accepting help isn’t weakness; teamwork makes big challenges possible.',
          ar: 'قبول المساعدة ليس ضعفاً؛ فالعمل الجماعي يجعل التحديات الكبيرة ممكنة.',
        },
        starsAwarded: 1,
      },
      {
        key: 'C',
        actionLine: {
          en: '“They’ll never agree. Let’s take the narrow rocks around the river.”',
          ar: '«لن يتفقوا أبداً. لنسلك الصخور الضيقة حول النهر.»',
        },
        intentionTag: { en: 'Take a detour', ar: 'سلوك طريق جانبي' },
        decisionTrait: 'hesitant',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c2_c1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Alma and Yasser slip past along the rocks, leaving the bridge broken behind them.',
              ar: 'يمر ألما وياسر عبر الصخور، ويبقى الجسر مكسوراً خلفهما.',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
          {
            id: 'c2_c2_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'The villagers still wait by the river. Let’s rewind and help them listen to one another!',
              ar: 'ما زال القرويون ينتظرون عند النهر. لنعد المشهد ونساعدهم على التعاون!',
            },
            cameraFocus: 'lead',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'The waterfall bridge remains broken while villagers wait on the bank.',
          ar: 'بقي جسر الشلال مكسوراً بينما ينتظر القرويون على الضفة.',
        },
        emotionalReflection: {
          en: 'Avoiding disagreement leaves the shared path broken. Rewind to unite the group!',
          ar: 'تجنب الخلاف يُبقي الطريق المشترك مكسوراً. أعد المشهد لتوحيد الفريق!',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'Work together with a family member or friend to complete a small task.',
      ar: 'تعاون مع أحد أفراد عائلتك أو صديق لإنجاز مهمة صغيرة معاً.',
    },
  },
  {
    id: 3,
    worldId: 1,
    chapterLabel: { en: 'Chapter 3', ar: 'الفصل الثالث' },
    title: { en: 'The Unkind Words', ar: 'الكلمات القاسية' },
    locationName: { en: 'Lantern Village Square', ar: 'ساحة قرية الفوانيس' },
    objective: { en: 'Responding to Bullying & Supporting Others', ar: 'مواجهة التنمر ومساندة الآخرين' },
    objectiveKey: 'support',
    teaser: {
      en: 'In Lantern Village Square, unkind kids are mocking Zaid’s handmade star lantern.',
      ar: 'في ساحة القرية، يسخر طفلان من الفانوس الخشبي الذي صنعه زيد بيديه.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c3_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `Across the golden bridge, ${leadName.en} and ${companionName.en} hear teasing laughter in Lantern Village Square.`,
          ar: `عبر الجسر الذهبي، يسمع ${leadName.ar} و${companionName.ar} ضحكات ساخرة في ساحة قرية الفوانيس.`,
        },
        cameraFocus: 'wide',
        npcMood: 'sad',
      },
      {
        id: 'c3_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `Look at Zaid—his lantern is dimming while they laugh at it. And Elder Haleema is right by the cottage!`,
          ar: `انظر إلى زيد—نور فانوسه يخفت بينما يسخرون منه. والجدة حليمة قريبة عند الكوخ!`,
        },
        cameraFocus: 'npc',
        npcMood: 'sad',
      },
      {
        id: 'c3_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s check on Zaid and speak with Elder Haleema right away.`,
          ar: `لنطمئن على زيد ونتحدث مع الجدة حليمة فوراً.`,
        },
        cameraFocus: 'lead',
        npcMood: 'sad',
      },
    ],
    hotspots: [
      {
        id: 'zaid',
        objectKey: 'level3_zaid',
        voiceRole: 'boy_npc',
        label: { en: 'Check on Zaid', ar: 'اطمئن على زيد' },
        speaker: { en: 'Zaid', ar: 'زيد' },
        dialogue: {
          en: 'I spent all week carving tiny stars on this lantern. Their teasing really hurts.',
          ar: 'قضيتُ الأسبوع كله أنحت النجوم على هذا الفانوس. سخريتهم تؤلمني حقاً.',
        },
      },
      {
        id: 'elder',
        objectKey: 'level3_elder',
        voiceRole: 'elder',
        label: { en: 'Ask Elder Haleema', ar: 'اسأل الجدة حليمة' },
        speaker: { en: 'Elder Haleema', ar: 'الجدة حليمة' },
        dialogue: {
          en: 'Remember, young explorers—asking a trusted adult for help is always brave and keeps everyone safe.',
          ar: 'تذكّرا دائماً أن طلب المساعدة من شخص بالغ موثوق تصرف شجاع ويحمي الجميع.',
        },
      },
      {
        id: 'lantern_craft',
        objectKey: 'level3_craft',
        voiceRole: 'narrator',
        label: { en: 'Inspect Lantern', ar: 'تأمل الفانوس' },
        speaker: { en: 'Carved Lantern', ar: 'الفانوس المنقوش' },
        dialogue: {
          en: 'Dozens of tiny wooden stars shimmer along the frame—crafted with real pride and care.',
          ar: 'تتلألأ عشرات النجوم المنحوتة بعناية فائقة—صُنعت بفخر ومحبة حقيقية.',
        },
      },
    ],
    momentPrompt: {
      en: 'How do Alma and Yasser stand up for Zaid?',
      ar: 'كيف يساند ألما وياسر زيداً؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“Zaid, your star lantern is amazing! Come with us to tell Elder Haleema together.”',
          ar: '«زيد، فانوسك النجمي رائع! تعال معنا لنخبر الجدة حليمة معاً.»',
        },
        intentionTag: { en: 'Support Zaid & ask trusted adult', ar: 'مساندة زيد والاستعانة ببالغ موثوق' },
        decisionTrait: 'supportive',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c3_a1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Elder Haleema steps gently into the square, stops the teasing, and helps everyone speak with respect.',
              ar: 'تتقدم الجدة حليمة بلطف إلى الساحة وتوقف السخرية وتساعد الجميع على الحديث باحترام.',
            },
            cameraFocus: 'npc',
            npcMood: 'happy',
          },
          {
            id: 'c3_a2',
            speaker: 'npc',
            voiceRole: 'boy_npc',
            speakerName: { en: 'Zaid', ar: 'زيد' },
            text: {
              en: 'My lantern is glowing bright gold again! Thank you for standing beside me!',
              ar: 'توهج فانوسي بالذهب المشرق مجدداً! شكراً لوقوفكما بجانبي!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'Zaid’s lantern blazes golden, and every lantern across Friendship Island shines bright!',
          ar: 'توهج فانوس زيد بالذهب، وأشرقت جميع الفوانيس في جزيرة الصداقة!',
        },
        emotionalReflection: {
          en: 'Standing beside a friend and calling on a trusted adult shows real courage and keeps everyone safe.',
          ar: 'الوقوف بجانب صديق والاستعانة بشخص بالغ موثوق يُظهر شجاعة حقيقية ويحمي الجميع.',
        },
        starsAwarded: 3,
        badgeId: 'courageous_friend',
        magicalItem: {
          id: 'starlight_lantern',
          name: { en: 'Zaid’s Starlight Lantern', ar: 'فانوس زيد النجمي' },
          description: {
            en: 'A miniature wooden lantern whose warm flame shines for courage and kindness.',
            ar: 'فانوس خشبي صغير يتوهج نوره الدافئ رمزاً للشجاعة واللطف.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: 'Laugh quietly with the crowd so they don’t tease us instead.',
          ar: 'الضحك مع المجموعة حتى لا يسخروا منا أيضاً.',
        },
        intentionTag: { en: 'Join the teasing', ar: 'مجاراة السخرية' },
        decisionTrait: 'hesitant',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c3_b1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Hearing more laughter, Zaid bows his head and his lantern fades to a tiny ember.',
              ar: 'عند سماع المزيد من الضحك، يطأطئ زيد رأسه ويخفت نور فانوسه تماماً.',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
          {
            id: 'c3_b2_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Even joining in a little hurts deeply. Let’s rewind and stand up beside Zaid!',
              ar: 'حتى المشاركة البسيطة في السخرية تؤلم بشدة. لنعد المشهد ونقف بجانب زيد!',
            },
            cameraFocus: 'lead',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'Zaid’s lantern dims low—waiting for kindness and courage to shine here.',
          ar: 'خفت نور فانوس زيد—بانتظار أن يسطع اللطف والشجاعة هنا.',
        },
        emotionalReflection: {
          en: 'You can always rewind and repair a mistake by choosing to stand beside your friend.',
          ar: 'يمكنك دائماً إعادة المشهد وتصحيح المسار بالوقوف بجانب صديقك.',
        },
        starsAwarded: 1,
      },
      {
        key: 'C',
        actionLine: {
          en: 'Stay silent and slip quickly past the square.',
          ar: 'التزام الصمت والمرور سريعاً بعيداً عن الساحة.',
        },
        intentionTag: { en: 'Walk away silently', ar: 'الابتعاد بصمت' },
        decisionTrait: 'independent',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c3_c1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'You hurry past the cottages while Zaid sits alone on the stone steps.',
              ar: 'تسرع بالابتعاد بينما يبقى زيد وحيداً على الدرجات الحجرية.',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
          {
            id: 'c3_c2_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Remember Elder Haleema is right nearby! Rewind to bring Zaid safely to her.',
              ar: 'تذكّر أن الجدة حليمة قريبة جداً! أعد المشهد لمساعدة زيد واللجوء إليها.',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'Zaid’s lantern remains unlit in the quiet square.',
          ar: 'بقي فانوس زيد مطفأً في الساحة الصامتة.',
        },
        emotionalReflection: {
          en: 'You never have to confront unkindness alone—asking a trusted adult for help is always strong and safe.',
          ar: 'لست مضطراً للمواجهة وحدك—طلب المساعدة من شخص بالغ موثوق اختيار قوي وآمن دائماً.',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'Say something kind to someone today, and remember that asking a trusted adult for help is a strong choice.',
      ar: 'قل شيئاً لطيفاً لشخص ما اليوم، وتذكّر أن طلب المساعدة من شخص بالغ موثوق هو اختيار قوي.',
    },
  },

  // ==================== WORLD 2: TRUTH CITY ====================
  {
    id: 4,
    worldId: 2,
    chapterLabel: { en: 'Chapter 1', ar: 'الفصل الأول' },
    title: { en: 'The Swirling Rumor', ar: 'الشائعة المتداولة' },
    locationName: { en: 'Archive Square', ar: 'ساحة الأرشيف' },
    objective: { en: 'Critical Thinking & Exposing Rumors', ar: 'التفكير النقدي وكشف الشائعات' },
    objectiveKey: 'truth',
    teaser: {
      en: 'A floating rumor blames clockmaker Rami for stopping the city astrolabe—before anyone checked the facts.',
      ar: 'تتّهم شائعة عائمة رامي صانع الساعات بإيقاف الأسطرلاب—قبل أن يتحقق أحد من الحقيقة.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c4_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `${leadName.en} and ${companionName.en} arrive in Truth City, where purple rumor screens hover above a whispering crowd.`,
          ar: `يصل ${leadName.ar} و${companionName.ar} إلى مدينة الحقيقة، حيث تحوم لوحات الشائعات فوق حشد يهمس.`,
        },
        cameraFocus: 'wide',
        npcMood: 'sad',
      },
      {
        id: 'c4_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `They’re blaming Rami for stopping the golden Astrolabe—yet look how sad he looks by the Archive!`,
          ar: `إنهم يلومون رامي على توقف الأسطرلاب الذهبي—لكن انظر كم يبدو حزيناً عند برج الأرشيف!`,
        },
        cameraFocus: 'npc',
        npcMood: 'sad',
      },
      {
        id: 'c4_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s talk to Rami and Layla and check the glowing Archive Ledger before believing the rumor.`,
          ar: `لنتحدث مع رامي وليلى ونفحص سجل الأرشيف المضيء قبل تصديق الشائعة.`,
        },
        cameraFocus: 'lead',
        npcMood: 'sad',
      },
    ],
    hotspots: [
      {
        id: 'rami',
        objectKey: 'level4_rami',
        voiceRole: 'boy_npc',
        label: { en: 'Ask Rami', ar: 'اسأل رامي' },
        speaker: { en: 'Rami', ar: 'رامي' },
        dialogue: {
          en: 'I ran up the stairs with my wrench because an owl feather jammed the gear—I was trying to fix it!',
          ar: 'ركضتُ على الدرج بمفاتيحي لأن ريشة بومة أوقفت الترس—كنت أحاول إصلاحه!',
        },
      },
      {
        id: 'layla',
        objectKey: 'level4_layla',
        voiceRole: 'girl_npc',
        label: { en: 'Ask Layla', ar: 'اسأل ليلى' },
        speaker: { en: 'Layla', ar: 'ليلى' },
        dialogue: {
          en: 'Kareem only saw Rami running out with a wrench, so we shared the tablet without asking why!',
          ar: 'رأى كريم رامي يخرج بالمفتاح فقط، فتناقلنا اللوحة دون أن نسأله عن السبب!',
        },
      },
      {
        id: 'ledger',
        objectKey: 'level4_ledger',
        voiceRole: 'narrator',
        label: { en: 'Inspect Archive Ledger', ar: 'افحص سجل الأرشيف' },
        speaker: { en: 'Archive Ledger', ar: 'سجل الأرشيف' },
        dialogue: {
          en: 'Truth Note: “Owl feather removed from Clock Gear 3 by Rami—mechanism oiled and ready.”',
          ar: 'ملاحظة الحقيقة: «أزال رامي ريشة البومة من الترس الثالث وقام بتزييته ليعود للعمل.»',
        },
      },
    ],
    momentPrompt: {
      en: 'What should Alma and Yasser do with the truth they uncovered?',
      ar: 'كيف يتصرف ألما وياسر بعد اكتشاف الحقيقة؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“Everyone, look at the Archive Ledger! Rami didn’t break the clock—he cleared a jammed feather to save it!”',
          ar: '«انظروا جميعاً إلى سجل الأرشيف! رامي لم يكسر الساعة—بل أزال ريشة عالقة لينقذها!»',
        },
        intentionTag: { en: 'Reveal proof & clear Rami’s name', ar: 'كشف الدليل وتبرئة رامي' },
        decisionTrait: 'observant',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c4_a1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Alma and Yasser hold up the golden Ledger beside Rami—and the purple rumor screens dissolve into clear sparkles!',
              ar: 'يرفع ألما وياسر السجل الذهبي بجانب رامي—فتتلاشى لوحات الشائعات إلى شرارات صافية!',
            },
            cameraFocus: 'prop',
            npcMood: 'happy',
          },
          {
            id: 'c4_a2',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Layla', ar: 'ليلى' },
            text: {
              en: 'We’re so sorry for jumping to conclusions, Rami! Look—the Celestial Astrolabe is spinning bright gold again!',
              ar: 'نعتذر بشدة لتسرعنا يا رامي! انظر—لقد عاد الأسطرلاب السماوي يدور بالذهب المشرق!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'The rumor tablets vanish, Layla and Kareem apologize and cheer beside Rami, and the Astrolabe spins brightly!',
          ar: 'تلاشت لوحات الشائعات، واعتذر ليلى وكريم لرامي وسط فرحة الجميع، وعاد الأسطرلاب للدوران بنور ساطع!',
        },
        emotionalReflection: {
          en: 'Checking facts before sharing protected an innocent friend and brought honesty back to the whole square.',
          ar: 'التحقق من الحقيقة قبل النشر حمى صديقاً بريئاً وأعاد الصدق والأمان للساحة كلها.',
        },
        starsAwarded: 3,
        badgeId: 'truth_seeker',
        magicalItem: {
          id: 'truth_compass',
          name: { en: 'Golden Fact Lens', ar: 'عدسة الحقيقة الذهبية' },
          description: {
            en: 'Shines clear aqua whenever someone asks for real proof before believing a rumor.',
            ar: 'تتوهج بالفيروزي الصافي كلما بحث أحدهم عن الدليل قبل تصديق الشائعة.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: '“The tablet looks exciting—let’s pass it along so everyone sees the drama.”',
          ar: '«اللوحة تبدو مثيرة—لنمررها للآخرين ليروا ما يحدث.»',
        },
        intentionTag: { en: 'Spread the rumor faster', ar: 'نشر الشائعة دون تحقق' },
        decisionTrait: 'hesitant',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c4_b1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'More purple rumor tablets multiply across the plaza while Layla and Kareem pull farther away from Rami.',
              ar: 'تتكاثر لوحات الشائعات البنفسجية في الساحة بينما يبتعد ليلى وكريم أكثر عن رامي.',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
          {
            id: 'c4_b2_out',
            speaker: 'npc',
            voiceRole: 'boy_npc',
            speakerName: { en: 'Rami', ar: 'رامي' },
            text: {
              en: 'Nobody asked what really happened… Please rewind and share the Archive Ledger with them!',
              ar: 'لم يسألني أحد عما حدث حقاً... هل تعيدان المشهد وتعرضان عليهم سجل الأرشيف؟',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'Rumor screens crowd the square and the Astrolabe stands still in twilight.',
          ar: 'ازدحمت الساحة بلوحات الشائعات وتوقف الأسطرلاب في الظلام.',
        },
        emotionalReflection: {
          en: 'Repeating unverified claims hurts real people. Rewind to see how sharing truth heals the community!',
          ar: 'ترديد الأخبار دون تحقق يؤذي الأصدقاء. أعد المشهد لترى كيف يداوي الصدق المجتمع!',
        },
        starsAwarded: 1,
      },
      {
        key: 'C',
        actionLine: {
          en: '“At least we know the truth quietly—let’s not get involved.”',
          ar: '«يكفي أننا نعرف الحقيقة بصمت—لا داعي للتدخل.»',
        },
        intentionTag: { en: 'Keep quiet', ar: 'الصمت وعدم الدفاع' },
        decisionTrait: 'independent',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c4_c1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Alma and Yasser tuck the ledger away and step back while the rumor continues hanging over Rami.',
              ar: 'يخفي ألما وياسر السجل ويتراجعان بينما تبقى الشائعة معلقة فوق رأس رامي.',
            },
            cameraFocus: 'lead',
            npcMood: 'sad',
          },
          {
            id: 'c4_c2_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Truth needs a friendly voice to shine. Let’s rewind and speak up for Rami!',
              ar: 'تحتاج الحقيقة إلى صوت شجاع لتشرق. لنعد المشهد وندافع عن رامي!',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'The rumor remains hovering above Archive Square while Rami waits alone.',
          ar: 'بقيت الشائعة تحوم فوق الساحة بينما ينتظر رامي وحيداً.',
        },
        emotionalReflection: {
          en: 'Standing up calmly with real proof clears unfair blame faster than silence.',
          ar: 'التحدث بهدوء مع الدليل الحقيقي يزيل الظلم أسرع من الصمت.',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'Check whether a surprising story is really true before repeating it to anyone today.',
      ar: 'تحقق من صحة أي قصة مفاجئة تسمعها اليوم قبل أن ترددها لأي شخص.',
    },
  },
  {
    id: 5,
    worldId: 2,
    chapterLabel: { en: 'Chapter 2', ar: 'الفصل الثاني' },
    title: { en: 'The Mysterious Message', ar: 'الرسالة الغامضة' },
    locationName: { en: 'Messenger Plaza', ar: 'ساحة الرسائل' },
    objective: { en: 'Digital Awareness & Safe Choices', ar: 'الوعي الرقمي والاختيار الآمن' },
    objectiveKey: 'digital',
    teaser: {
      en: 'A flashy message promises Hana free star gems—if she shares everyone’s private lantern codes.',
      ar: 'تعد رسالة براقة هناء بجواهر نجمية مجانية—إذا شاركت رموز الفوانيس الخاصة بالجميع.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c5_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `Across Messenger Plaza, ${leadName.en} and ${companionName.en} spot Hana staring at a flashing mystery scroll.`,
          ar: `في ساحة الرسائل، يلمح ${leadName.ar} و${companionName.ar} هناء تحدّق في لفافة غامضة متوهجة.`,
        },
        cameraFocus: 'wide',
        npcMood: 'idle',
      },
      {
        id: 'c5_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `Wait—why is that scroll flashing so urgently and asking for secret lantern codes?`,
          ar: `انتظر—لماذا تومض هذه اللفافة باستعجال وتطلب رموز الفوانيس السرية؟`,
        },
        cameraFocus: 'prop',
        npcMood: 'idle',
      },
      {
        id: 'c5_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s talk with Hana, inspect the scroll closely, and ask Inspector Nabil!`,
          ar: `لنتحدث مع هناء ونفحص اللفافة عن قرب ونسأل المفتش نبيل!`,
        },
        cameraFocus: 'lead',
        npcMood: 'idle',
      },
    ],
    hotspots: [
      {
        id: 'hana',
        objectKey: 'level5_hana',
        voiceRole: 'girl_npc',
        label: { en: 'Talk to Hana', ar: 'تحدّث مع هناء' },
        speaker: { en: 'Hana', ar: 'هناء' },
        dialogue: {
          en: 'It says “ACT IN 10 SECONDS for free Star Gems!” It sounds exciting, yet something feels strange.',
          ar: 'تقول: «سارع خلال 10 ثوانٍ لتربح جواهر مجانية!» تبدو مغرية، لكن شيئاً فيها يبدو غريباً.',
        },
      },
      {
        id: 'mystery_scroll',
        objectKey: 'level5_scroll',
        voiceRole: 'narrator',
        label: { en: 'Inspect Scroll', ar: 'افحص اللفافة' },
        speaker: { en: 'Scroll Clue', ar: 'دليل اللفافة' },
        dialogue: {
          en: 'No verified city seal—just hidden hooks trying to collect private family codes!',
          ar: 'لا يوجد ختم رسمي للمدينة—بل خطافات مخفية تحاول سرقة الرموز الخاصة بالعائلات!',
        },
      },
      {
        id: 'nabil',
        objectKey: 'level5_nabil',
        voiceRole: 'elder',
        label: { en: 'Ask Inspector Nabil', ar: 'اسأل المفتش نبيل' },
        speaker: { en: 'Inspector Nabil', ar: 'المفتش نبيل' },
        dialogue: {
          en: 'Real helpers never rush you or ask for private codes. Showing a trusted adult keeps everyone safe!',
          ar: 'المساعدون الحقيقيون لا يستعجلونك ولا يطلبون رموزك الخاصة. إخبار شخص بالغ موثوق يحمي الجميع!',
        },
      },
    ],
    momentPrompt: {
      en: 'How do Alma and Yasser help Hana handle the mystery scroll?',
      ar: 'كيف يساعد ألما وياسر هناء في التعامل مع اللفافة الغامضة؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“Hana, it’s a trick! Let’s keep our codes private and bring the scroll straight to Inspector Nabil.”',
          ar: '«هناء، إنها خدعة! لنحفظ رموزنا الخاصة ونُري اللفافة للمفتش نبيل فوراً.»',
        },
        intentionTag: { en: 'Verify & protect private info', ar: 'التحقق وحماية المعلومات الخاصة' },
        decisionTrait: 'supportive',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c5_a1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Inspector Nabil raises a glowing aqua Shield of Truth, dissolving the tricky scroll into harmless dust!',
              ar: 'يرفع المفتش نبيل درع الحقيقة الفيروزي، فتتبدد اللفافة المخادعة في الهواء دون أذى!',
            },
            cameraFocus: 'prop',
            npcMood: 'happy',
          },
          {
            id: 'c5_a2',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Hana', ar: 'هناء' },
            text: {
              en: 'Phew—thank you for helping me pause and check! All the plaza lanterns are glowing safe and bright!',
              ar: 'الحمد لله—شكراً لمساعدتي على التمهل والتحقق! جميع فوانيس الساحة تضيء بأمان الآن!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'The Shield of Truth clears the deceptive scroll, Hana beams safely, and Truth City shines bright gold!',
          ar: 'بدّد درع الحقيقة اللفافة المخادعة، وابتسمت هناء بأمان، وتوهجت مدينة الحقيقة بالذهب!',
        },
        emotionalReflection: {
          en: 'Pausing on urgent “free prize” messages and checking with a trusted adult protects everyone’s safety.',
          ar: 'التمهل أمام رسائل الجوائز المستعجلة واستشارة شخص بالغ موثوق يحمي سلامة الجميع.',
        },
        starsAwarded: 3,
        badgeId: 'digital_guardian',
        magicalItem: {
          id: 'truth_shield_charm',
          name: { en: 'Truth Keeper Shield', ar: 'درع حارس الصدق' },
          description: {
            en: 'A shimmering aqua amulet celebrating wise and safe digital choices.',
            ar: 'تميمة فيروزية متلألئة تحتفي بالاختيارات الرقمية الحكيمة والآمنة.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: '“Just forward it to friends—maybe one of them knows if the gems are real.”',
          ar: '«مرريها للأصدقاء فقط—ربما يعرف أحدهم إن كانت الجواهر حقيقية.»',
        },
        intentionTag: { en: 'Forward risky message', ar: 'إعادة إرسال رسالة مريبة' },
        decisionTrait: 'hesitant',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c5_b1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Forwarding the scroll spawns tricky decoy tablets across the plaza while Hana and Inspector Nabil look alarmed!',
              ar: 'إعادة إرسال اللفافة تُطلق لوحات مخادعة في أرجاء الساحة بينما يشعر هناء والمفتش نبيل بالقلق!',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
          {
            id: 'c5_b2_out',
            speaker: 'npc',
            voiceRole: 'elder',
            speakerName: { en: 'Inspector Nabil', ar: 'المفتش نبيل' },
            text: {
              en: 'Sending unsafe links passes risk to friends too! Let’s rewind and protect our codes together.',
              ar: 'إرسال الروابط غير الآمنة ينقل الخطر للأصدقاء أيضاً! لنعد المشهد ونحمي معلوماتنا معاً.',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'Decoy screens flicker over Messenger Plaza waiting to be cleared.',
          ar: 'تومض الشاشات المخادعة في ساحة الرسائل بانتظار إزالتها.',
        },
        emotionalReflection: {
          en: 'Never forward suspicious messages—rewind and bring them straight to a trusted adult.',
          ar: 'لا تعِد أبداً إرسال الرسائل المريبة—أعد المشهد وأرها لشخص بالغ موثوق.',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'Remember the golden digital rule today: pause before clicking urgent links and check with a trusted adult.',
      ar: 'تذكّر القاعدة الذهبية اليوم: تمهّل قبل الضغط على الروابط المستعجلة واستشر شخصاً بالغاً موثوقاً.',
    },
  },

  // ==================== WORLD 3: THE CHOICE KINGDOM ====================
  {
    id: 6,
    worldId: 3,
    chapterLabel: { en: 'Chapter 1', ar: 'الفصل الأول' },
    title: { en: 'The Divided Path', ar: 'المفترق المنقسم' },
    locationName: { en: 'Whispering Crossroads', ar: 'مفترق الغابة الهامس' },
    objective: { en: 'Resolving Arguments & Rebuilding Friendship', ar: 'حل الخلافات وبناء الصداقة' },
    objectiveKey: 'peace',
    teaser: {
      en: 'Best friends Joud and Faris are arguing over which forest path to take—and refusing to listen.',
      ar: 'يتجادل الصديقان جود وفارس حول مسار الغابة الذي سيسلكانه—ويرفضان الاستماع لبعضهما.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c6_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `${leadName.en} and ${companionName.en} enter the golden Forest of Choices, where two voices echo by a wooden signpost.`,
          ar: `يدخل ${leadName.ar} و${companionName.ar} غابة الاختيارات الذهبية، حيث يتعالى صوتان عند لافتة خشبية.`,
        },
        cameraFocus: 'wide',
        npcMood: 'sad',
      },
      {
        id: 'c6_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `Joud and Faris look really upset with each other! Why are they standing back-to-back?`,
          ar: `يبدو جود وفارس منزعجين جداً من بعضهما! لماذا يقفان متباعدين هكذا؟`,
        },
        cameraFocus: 'npc',
        npcMood: 'sad',
      },
      {
        id: 'c6_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s listen to both Joud and Faris and read the Crossroads Signpost!`,
          ar: `لنستمع إلى كل من جود وفارس ونقرأ لافتة المفترق!`,
        },
        cameraFocus: 'lead',
        npcMood: 'sad',
      },
    ],
    hotspots: [
      {
        id: 'joud',
        objectKey: 'level6_joud',
        voiceRole: 'girl_npc',
        label: { en: 'Listen to Joud', ar: 'استمع إلى جود' },
        speaker: { en: 'Joud', ar: 'جود' },
        dialogue: {
          en: 'Honestly… the mossy rocks by the stream look slippery and scare me, so I pushed for the high trail.',
          ar: 'بصراحة... الصخور الرطبة عند الجدول تخيفني لأنها زلقة، لذلك أصررت على المسار العلوي.',
        },
      },
      {
        id: 'faris',
        objectKey: 'level6_faris',
        voiceRole: 'boy_npc',
        label: { en: 'Listen to Faris', ar: 'استمع إلى فارس' },
        speaker: { en: 'Faris', ar: 'فارس' },
        dialogue: {
          en: 'I promised to check on a baby deer near the stream, and I felt hurt when Joud wouldn’t listen!',
          ar: 'وعدتُ بالاطمئنان على غزال صغير قرب الجدول، وشعرت بالضيق عندما لم تستمع لي جود!',
        },
      },
      {
        id: 'signpost',
        objectKey: 'level6_signpost',
        voiceRole: 'narrator',
        label: { en: 'Read Signpost', ar: 'اقرأ اللافتة' },
        speaker: { en: 'Crossroads Map', ar: 'خريطة المفترق' },
        dialogue: {
          en: 'Both trails actually meet smoothly at Canopy Overlook—and the high bridge safely views the stream below!',
          ar: 'كلا المسارين يلتقيان في إطلالة المظلة—ويمكن رؤية الجدول بأمان من الجسر العلوي!',
        },
      },
    ],
    momentPrompt: {
      en: 'How can Alma and Yasser help Joud and Faris make peace?',
      ar: 'كيف يساعد ألما وياسر جود وفارس على المصالحة؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“Let’s share why each path matters! You can view the deer safely from the high bridge, then meet at the Overlook together!”',
          ar: '«تشاركا سبب قلقكما! يمكنكما رؤية الغزال بأمان من الجسر العلوي ثم إكمال الطريق معاً نحو الإطلالة!»',
        },
        intentionTag: { en: 'Make peace & share a plan', ar: 'المصالحة ووضع خطة مشتركة' },
        decisionTrait: 'empathetic',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c6_a1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Hearing each other’s feelings, Joud and Faris turn around smiling and step back side-by-side at the signpost!',
              ar: 'بعد سماع مشاعر بعضهما، يلتفت جود وفارس بابتسامة ويقفان معاً عند اللافتة المضيئة!',
            },
            cameraFocus: 'npc',
            npcMood: 'happy',
          },
          {
            id: 'c6_a2',
            speaker: 'npc',
            voiceRole: 'boy_npc',
            speakerName: { en: 'Faris', ar: 'فارس' },
            text: {
              en: 'I didn’t know the rocks scared you, Joud! Look at the golden fireflies lighting our shared trail now!',
              ar: 'لم أعلم أن الصخور تخيفك يا جود! انظرا كيف تضيء اليراعات الذهبية طريقنا المشترك الآن!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'Joud and Faris reunite happily beside the glowing signpost and golden fireflies fill the forest!',
          ar: 'تصالح جود وفارس بسعادة بجانب اللافتة المتوهجة، وامتلأت الغابة باليراعات الذهبية!',
        },
        emotionalReflection: {
          en: 'Listening underneath an argument reveals real feelings—making peace and teamwork possible again.',
          ar: 'الإنصات لما وراء الخلاف يكشف المشاعر الحقيقية—ويجعل المصالحة والعمل معاً ممكنين.',
        },
        starsAwarded: 3,
        badgeId: 'peacemaker',
        magicalItem: {
          id: 'harmony_leaf',
          name: { en: 'Golden Olive Leaf', ar: 'ورقة الوفاق الذهبية' },
          description: {
            en: 'Glows warmly whenever two friends listen and rebuild peace.',
            ar: 'تتوهج بدفء كلما أنصت صديقان وأعادا بناء السلام بينهما.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: '“Joud is right—Faris, just stop arguing and follow the high path.”',
          ar: '«جود على حق—توقف عن الجدال يا فارس واتبع المسار العلوي.»',
        },
        intentionTag: { en: 'Take one side', ar: 'الانحياز لطرف واحد' },
        decisionTrait: 'independent',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c6_b1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Faris walks away alone toward the shadowed riverbank while Joud lowers her eyes uncomfortably.',
              ar: 'يبتعد فارس وحيداً نحو الضفة المظلمة بينما تخفض جود نظرها بشعور غير مريح.',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
          {
            id: 'c6_b2_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Taking sides left Faris unheard. Rewind to help both friends understand one another!',
              ar: 'الانحياز ترك فارس دون إنصات. أعد المشهد لمساعدة الصديقين على التفاهم!',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'Faris walks apart down the riverbank while the signpost stays dim.',
          ar: 'ابتعد فارس على ضفة النهر وبقيت اللافتة خافتة.',
        },
        emotionalReflection: {
          en: 'Real peacemaking listens to both friends’ worries instead of declaring one side wrong.',
          ar: 'صناعة السلام الحقيقية تستمع لمخاوف الطرفين بدلاً من تخطئة أحدهما.',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'If two friends disagree today, help both share how they feel so everyone finds a fair plan.',
      ar: 'إذا اختلف صديقان اليوم، ساعدهما على التعبير عن مشاعرهما لإيجاد خطة عادلة للجميع.',
    },
  },
  {
    id: 7,
    worldId: 3,
    chapterLabel: { en: 'Chapter 2', ar: 'الفصل الثاني' },
    title: { en: 'Heart of the Great Canopy', ar: 'قلب المظلة العظيمة' },
    locationName: { en: 'Great Treehouse Glade', ar: 'مرج بيت الشجرة العظيم' },
    objective: { en: 'Confidence & Responsible Decisions', ar: 'الثقة بالنفس والقرار المسؤول' },
    objectiveKey: 'stewardship',
    teaser: {
      en: 'Malak feels nervous on the mossy steps while fallen branches block the Great Tree’s stream.',
      ar: 'تشعر ملاك بالتوتر على الدرجات بينما تسد الأغصان المتساقطة جدول الشجرة العظيمة.',
    },
    openingBeats: (
      leadName: LocalizedText,
      companionName: LocalizedText,
      leadRole: CharacterId,
      companionRole: CharacterId
    ) => [
      {
        id: 'c7_b1',
        speaker: 'narrator',
        voiceRole: 'narrator',
        speakerName: { en: 'Storyteller', ar: 'الراوي' },
        text: {
          en: `Beneath the towering Great Canopy Treehouse, ${leadName.en} and ${companionName.en} see its golden windows flickering low.`,
          ar: `تحت بيت الشجرة العظيم، يرى ${leadName.ar} و${companionName.ar} نوافذه الذهبية تومض بضوء خافت.`,
        },
        cameraFocus: 'wide',
        npcMood: 'sad',
      },
      {
        id: 'c7_b2',
        speaker: 'companion',
        voiceRole: companionRole,
        speakerName: companionName,
        text: {
          en: `Malak looks frozen near the stream, and fallen branches are blocking the water flow!`,
          ar: `تبدو ملاك متجمدة من التردد قرب الجدول، وهناك أغصان ساقطة تسد مجرى المياه!`,
        },
        cameraFocus: 'npc',
        npcMood: 'sad',
      },
      {
        id: 'c7_b3',
        speaker: 'lead',
        voiceRole: leadRole,
        speakerName: leadName,
        text: {
          en: `Let’s encourage Malak, speak with Tarek, and check the Great Tree roots together.`,
          ar: `لنشجع ملاك ونتحدث مع طارق ونفحص جذور الشجرة العظيمة معاً.`,
        },
        cameraFocus: 'lead',
        npcMood: 'idle',
      },
    ],
    hotspots: [
      {
        id: 'malak',
        objectKey: 'level7_malak',
        voiceRole: 'girl_npc',
        label: { en: 'Encourage Malak', ar: 'شجّع ملاك' },
        speaker: { en: 'Malak', ar: 'ملاك' },
        dialogue: {
          en: 'I dropped the golden forest seeds when the wind blew, and now I feel too scared to keep going.',
          ar: 'سقطت مني بذور الغابة الذهبية عندما هبّت الريح، والآن أشعر بخوف شديد يمنعني من المتابعة.',
        },
      },
      {
        id: 'tarek',
        objectKey: 'level7_tarek',
        voiceRole: 'boy_npc',
        label: { en: 'Ask Tarek', ar: 'اسأل طارق' },
        speaker: { en: 'Tarek', ar: 'طارق' },
        dialogue: {
          en: 'Wait—clearing that heavy branch looks messy. Should we just hurry home before sunset instead?',
          ar: 'مهلاً—إزالة ذلك الغصن الثقيل متعبة. هل نسرع بالعودة قبل الغروب بدلاً من ذلك؟',
        },
      },
      {
        id: 'great_roots',
        objectKey: 'level7_roots',
        voiceRole: 'narrator',
        label: { en: 'Inspect Tree Stream', ar: 'افحص جدول الشجرة' },
        speaker: { en: 'Forest Whisper', ar: 'همسة الغابة' },
        dialogue: {
          en: 'When the stream flows clear and the golden seeds are planted, the whole Great Tree blooms anew!',
          ar: 'عندما يجري الجدول صافياً وتُزرع البذور الذهبية، تزهر الشجرة العظيمة بأكملها من جديد!',
        },
      },
    ],
    momentPrompt: {
      en: 'What responsible choice do Alma and Yasser lead here?',
      ar: 'ما القرار المسؤول الذي يقوده ألما وياسر هنا؟',
    },
    choices: [
      {
        key: 'A',
        actionLine: {
          en: '“One step at a time, Malak! Let’s lift the branch together, clear the stream, and plant the golden seeds!”',
          ar: '«خطوة بخطوة يا ملاك! لنرفع الغصن معاً ونفتح الجدول ونزرع البذور الذهبية!»',
        },
        intentionTag: { en: 'Overcome fear & care for forest', ar: 'تجاوز الخوف ورعاية الغابة' },
        decisionTrait: 'supportive',
        isRestorative: true,
        storyBeats: [
          {
            id: 'c7_a1',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Alma, Yasser, Malak, and Tarek lift the fallen branch aside—freeing the crystal stream to rush happily again!',
              ar: 'يرفع ألما وياسر وملاك وطارق الغصن بعيداً—فتتدفق المياه الصافية في الجدول بسعادة من جديد!',
            },
            cameraFocus: 'prop',
            npcMood: 'happy',
          },
          {
            id: 'c7_a2',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Malak', ar: 'ملاك' },
            text: {
              en: 'Look—golden blossoms are sprouting along the bank and every Great Treehouse window is blazing warm gold!',
              ar: 'انظرا—الأزهار الذهبية تنبت على الضفة وكل نوافذ بيت الشجرة تتوهج بالذهب الدافئ!',
            },
            cameraFocus: 'wide',
            npcMood: 'wave',
          },
        ],
        worldTransformation: {
          en: 'The blocked branch clears away, golden saplings bloom around the glade, and the Great Treehouse glows brightly!',
          ar: 'أُزيل الغصن العالق، وتفتّحت البراعم الذهبية حول المرج، وتوهج بيت الشجرة بنور بهي!',
        },
        emotionalReflection: {
          en: 'Facing fears step-by-step and taking responsible care of shared spaces makes the whole world bloom.',
          ar: 'مواجهة المخاوف خطوة بخطوة وتحمل مسؤولية العناية بمكاننا المشترك يجعلان العالم يزهر.',
        },
        starsAwarded: 3,
        badgeId: 'canopy_keeper',
        magicalItem: {
          id: 'canopy_seed',
          name: { en: 'Starbloom Canopy Seed', ar: 'بذرة المظلة النجمية' },
          description: {
            en: 'A radiant golden seed that blooms whenever courage and responsibility meet.',
            ar: 'بذرة ذهبية مشرقة تزهر كلما التقت الشجاعة بالمسؤولية.',
          },
        },
      },
      {
        key: 'B',
        actionLine: {
          en: '“Leave the branch in the water—someone else will clean it up tomorrow.”',
          ar: '«اتركوا الغصن في الماء—سينظفه شخص آخر غداً.»',
        },
        intentionTag: { en: 'Leave mess behind', ar: 'إهمال المشكلة والانصراف' },
        decisionTrait: 'hesitant',
        isRestorative: false,
        storyBeats: [
          {
            id: 'c7_b1_out',
            speaker: 'narrator',
            voiceRole: 'narrator',
            speakerName: { en: 'Storyteller', ar: 'الراوي' },
            text: {
              en: 'Everyone walks toward the edge while the Great Treehouse windows flicker dim behind the blocked stream.',
              ar: 'يبتعد الجميع بينما تخفت نوافذ بيت الشجرة خلف الجدول المسدود.',
            },
            cameraFocus: 'wide',
            npcMood: 'sad',
          },
          {
            id: 'c7_b2_out',
            speaker: 'npc',
            voiceRole: 'girl_npc',
            speakerName: { en: 'Malak', ar: 'ملاك' },
            text: {
              en: 'The forest looks so dim without our help… Shall we rewind and take care of the stream together?',
              ar: 'تبدو الغابة باهتة دون مساعدتنا... هل نعيد المشهد ونعتني بالجدول معاً؟',
            },
            cameraFocus: 'npc',
            npcMood: 'sad',
          },
        ],
        worldTransformation: {
          en: 'The fallen branch still blocks the stream and the Great Treehouse windows remain dim.',
          ar: 'ما زال الغصن يسد الجدول وبقيت نوافذ بيت الشجرة خافتة.',
        },
        emotionalReflection: {
          en: 'Small responsible actions protect our shared world—rewind to watch the glade come alive!',
          ar: 'الأفعال المسؤولة الصغيرة تحمي عالمنا المشترك—أعد المشهد لترى المرج ينبض بالحياة!',
        },
        starsAwarded: 1,
      },
    ],
    coreMission: {
      en: 'Notice one small way you can care for a shared space at home or school today—and encourage someone feeling nervous.',
      ar: 'انتبه اليوم لطريقة بسيطة تعتني بها بمكان مشترك في البيت أو المدرسة—وشجّع شخصاً يشعر بالتوتر.',
    },
  },
];
