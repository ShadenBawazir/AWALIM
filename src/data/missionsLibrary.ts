import { AgeGroup, ChoiceKey, CuratedMission, LevelId, LocalizedText } from '../types/game';

export const CURATED_MISSIONS: CuratedMission[] = [
  // --- LEVEL 1: EMPATHY & INCLUSION ---
  {
    id: 'emp_710_1',
    ageGroup: '7-10',
    objectiveKey: 'empathy',
    preferredTraits: ['empathetic', 'observant'],
    title: { en: 'The Playground Smile Invitation', ar: 'دعوة الابتسامة في وقت اللعب' },
    description: {
      en: 'Today, look for someone sitting quietly at recess, home, or an activity, and invite them to play or sit next to you.',
      ar: 'اليوم، ابحث عن شخص يجلس بهدوء في الفسحة أو المنزل أو نشاط جماعي، وادعه للعب أو الجلوس بجانبك.',
    },
    safetyTip: {
      en: 'Always stay in a safe, familiar place like school, home, or with family.',
      ar: 'ابقَ دائماً في مكان آمن ومألوف مثل المدرسة أو المنزل أو مع العائلة.',
    },
  },
  {
    id: 'emp_710_2',
    ageGroup: '7-10',
    objectiveKey: 'empathy',
    preferredTraits: ['hesitant', 'independent'],
    title: { en: 'Notice & Listen Check-In', ar: 'لحظة انتباه وإصغاء' },
    description: {
      en: 'Ask a classmate, sibling, or friend “How was your day?” and listen carefully to their whole answer without interrupting.',
      ar: 'اسأل زميلاً أو أخاً أو صديقاً: «كيف كان يومك؟» واستمع لإجابته كاملة باهتمام دون مقاطعة.',
    },
    safetyTip: {
      en: 'Share kind questions with people you already know and trust.',
      ar: 'وجّه أسئلتك اللطيفة للأشخاص الذين تعرفهم وتثق بهم.',
    },
  },
  {
    id: 'emp_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'empathy',
    preferredTraits: ['empathetic', 'observant'],
    title: { en: 'Bridge the Table Gap', ar: 'مدّ جسر الترحيب' },
    description: {
      en: 'Notice someone working or eating alone in class or a club today, and bring them into your group conversation with a genuine question.',
      ar: 'انتبه اليوم لشخص يعمل أو يجلس بمفرده في الصف أو النادي، وأشركه في حديث مجموعتك بسؤال لطيف ومرحّب.',
    },
    safetyTip: {
      en: 'Practice inclusion safely within your school, family, or supervised community spaces.',
      ar: 'مارس الاحتواء بأمان داخل مدرستك أو عائلتك أو الأنشطة الخاضعة للإشراف.',
    },
  },
  {
    id: 'emp_1115_2',
    ageGroup: '11-15',
    objectiveKey: 'empathy',
    preferredTraits: ['hesitant', 'independent'],
    title: { en: 'Silent Listener Challenge', ar: 'تحدي المستمع الواعي' },
    description: {
      en: 'Before offering advice to a friend or sibling today, ask them how they are feeling and acknowledge their point of view first.',
      ar: 'قبل أن تقدم نصيحة لصديق أو أخ اليوم، اسأله عن شعوره وعبّر عن تفهمك لوجهة نظره أولاً.',
    },
    safetyTip: {
      en: 'Keep conversations respectful and reach out to an adult if a friend seems deeply upset.',
      ar: 'حافظ على حديث محترم، واستعن بشخص بالغ موثوق إذا بدا صديقك حزيناً جداً.',
    },
  },

  // --- LEVEL 2: COOPERATION & TEAMWORK ---
  {
    id: 'coop_710_1',
    ageGroup: '7-10',
    objectiveKey: 'cooperation',
    preferredTraits: ['empathetic', 'observant', 'supportive'],
    title: { en: 'Family Helper Team-Up', ar: 'فريق المساعدة العائلي' },
    description: {
      en: 'Pick a small home task—like setting the table, tidying books, or sorting toys—and ask a family member how you can do it together as a team.',
      ar: 'اختر مهمة منزلية صغيرة—مثل ترتيب المائدة أو الكتب—واسأل أحد أفراد عائلتك كيف يمكنكما إنجازها معاً كفريق.',
    },
    safetyTip: {
      en: 'Choose simple, safe chores with a parent or family member.',
      ar: 'اختر مهام بسيطة وآمنة مع أحد الوالدين أو أفراد الأسرة.',
    },
  },
  {
    id: 'coop_710_2',
    ageGroup: '7-10',
    objectiveKey: 'cooperation',
    preferredTraits: ['independent', 'hesitant'],
    title: { en: 'Two Ideas Are Better Than One', ar: 'فكرتان أفضل من فكرة' },
    description: {
      en: 'During a game or drawing project with a friend or sibling, ask for their idea first and combine it with yours.',
      ar: 'أثناء لعبة أو مشروع رسم مع صديق أو أخ، اطلب فكرته أولاً وادمجها مع فكرتك.',
    },
    safetyTip: {
      en: 'Take turns calmly and listen respectfully to each other.',
      ar: 'تبادلا الأدوار بهدوء واستمعا لبعضكما باحترام.',
    },
  },
  {
    id: 'coop_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'cooperation',
    preferredTraits: ['empathetic', 'observant', 'supportive'],
    title: { en: 'The Quiet Voice Amplifier', ar: 'منح الفرصة للصوت الهادئ' },
    description: {
      en: 'In your next group task or family discussion, notice if someone hasn’t spoken yet and ask what idea they would like to add.',
      ar: 'في عملك الجماعي القادم أو نقاش العائلة، لاحظ إن كان هناك من لم يتحدث بعد واسأله عن رأيه وفكرته.',
    },
    safetyTip: {
      en: 'Keep teamwork positive and inclusive in class, clubs, or at home.',
      ar: 'حافظ على روح التعاون الإيجابي في الصف أو النادي أو المنزل.',
    },
  },
  {
    id: 'coop_1115_2',
    ageGroup: '11-15',
    objectiveKey: 'cooperation',
    preferredTraits: ['independent', 'hesitant'],
    title: { en: 'Shared Strength Pact', ar: 'اتفاق القوة المشتركة' },
    description: {
      en: 'Instead of doing a whole project or chore alone today, split the steps fairly with a sibling or classmate and thank them for their part.',
      ar: 'بدلاً من إنجاز مشروع أو عمل كامل بمفردك اليوم، قسّم الخطوات بعدل مع زميل أو أخ واشكره على دوره.',
    },
    safetyTip: {
      en: 'Ask a parent or teacher if you need help dividing a bigger task fairly.',
      ar: 'اسأل والداً أو معلماً إذا احتجت مساعدة في تقسيم مهمة كبيرة بعدل.',
    },
  },

  // --- LEVEL 3: ANTI-BULLYING & SUPPORT ---
  {
    id: 'sup_710_1',
    ageGroup: '7-10',
    objectiveKey: 'support',
    preferredTraits: ['supportive', 'empathetic'],
    title: { en: 'Kind Words & Trusted Circle', ar: 'الكلمة الطيبة ودائرة الثقة' },
    description: {
      en: 'Say one genuine compliment to someone about something they worked hard on today—and name two trusted adults you can always talk to if someone is unkind.',
      ar: 'وجّه كلمة تشجيع صادقة لشخص اجتهد في عمل شيء اليوم—واذكر شخصين بالغين موثوقين يمكنك التحدث معهما دائماً إذا تصرف أحد بقسوة.',
    },
    safetyTip: {
      en: 'Telling a parent, teacher, or school counselor when someone is hurt is brave and safe.',
      ar: 'إخبار الوالدين أو المعلم عند تعرض أحد للأذى تصرف شجاع وآمن.',
    },
  },
  {
    id: 'sup_710_2',
    ageGroup: '7-10',
    objectiveKey: 'support',
    preferredTraits: ['hesitant', 'independent'],
    title: { en: 'Stand Beside a Friend', ar: 'الوقوف بجانب صديق' },
    description: {
      en: 'If you hear someone teasing another kid today, don’t laugh along—walk over to stand kindly beside the kid and tell a trusted teacher or parent.',
      ar: 'إذا سمعت أحداً يسخر من طفل آخر اليوم، لا تضحك معه—اقترب وقف بلطف بجانب الطفل وأخبر معلماً أو والداً موثوقاً.',
    },
    safetyTip: {
      en: 'Never argue aggressively; stay safe and involve a trusted adult right away.',
      ar: 'لا تدخل في شجار أبداً؛ حافظ على سلامتك وأشرك شخصاً بالغاً موثوقاً فوراً.',
    },
  },
  {
    id: 'sup_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'support',
    preferredTraits: ['supportive', 'empathetic'],
    title: { en: 'Upstander Encouragement', ar: 'مساندة الشجاعة واللطف' },
    description: {
      en: 'Give sincere encouragement to someone who is nervous about presenting or sharing creative work, and remember trusted adults are always allies against bullying.',
      ar: 'قدّم تشجيعاً صادقاً لشخص متوتر قبل عرض أو مشاركة عمله الإبداعي، وتذكّر أن الكبار الموثوقين سند دائم ضد التنمر.',
    },
    safetyTip: {
      en: 'Support others respectfully and report unkind behavior offline or online to a trusted adult.',
      ar: 'ساند الآخرين باحترام وأبلغ شخصاً بالغاً موثوقاً عن أي سلوك مؤذٍ في المدرسة أو عبر الإنترنت.',
    },
  },
  {
    id: 'sup_1115_2',
    ageGroup: '11-15',
    objectiveKey: 'support',
    preferredTraits: ['hesitant', 'independent'],
    title: { en: 'Check-In & Safe Ally Plan', ar: 'خطة المساندة الآمنة' },
    description: {
      en: 'Think of a calm phrase you can say to shift away from teasing (like “Hey, let’s head over here”) and check privately with the targeted peer afterward.',
      ar: 'فكّر في عبارة هادئة لتغيير الموقف عند السخرية (مثل: «هيا نذهب من هنا») واطمئن على زميلك بلطف بعدها، وأخبر شخصاً بالغاً عند الحاجة.',
    },
    safetyTip: {
      en: 'Your safety comes first—involving a parent, counselor, or teacher is a strong leadership choice.',
      ar: 'سلامتك أولاً دائماً—إشراك الوالد أو المرشد أو المعلم هو اختيار قيادي قوي.',
    },
  },

  // --- LEVEL 4: TRUTH CITY - EXPOSING RUMORS ---
  {
    id: 'tru_710_1',
    ageGroup: '7-10',
    objectiveKey: 'truth',
    preferredTraits: ['empathetic', 'observant', 'supportive'],
    title: { en: 'Check Before Sharing', ar: 'تحقق قبل أن تنشر' },
    description: {
      en: 'If someone tells you a surprising story about a classmate or neighbor today, pause and ask “Do we know this for sure?” instead of repeating it.',
      ar: 'إذا أخبرك أحد قصة مفاجئة عن زميل أو جار اليوم، توقف واسأل: «هل نعرف هذا بالتأكيد؟» بدلاً من ترديدها.',
    },
    safetyTip: {
      en: 'Ask a trusted adult if you feel unsure whether a story is true or fair.',
      ar: 'اسأل شخصاً بالغاً موثوقاً إذا لم تكن متأكداً من صحة أو عدل قصة سمعتها.',
    },
  },
  {
    id: 'tru_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'truth',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'The Fact-Checker Pause', ar: 'وقفة التحقق من الخبر' },
    description: {
      en: 'Before forwarding any rumor, screenshot, or dramatic claim today, check two reliable details or speak directly to someone trustworthy first.',
      ar: 'قبل إعادة إرسال أي شائعة أو لقطة شاشة مثيرة اليوم، تحقق من مصدر موثوق أو اسأل شخصاً جديراً بالثقة أولاً.',
    },
    safetyTip: {
      en: 'Stopping a rumor calmly protects friendships and keeps school spaces respectful.',
      ar: 'إيقاف الشائعة بهدوء يحمي الصداقات ويحفظ الاحترام في المدرسة.',
    },
  },

  // --- LEVEL 5: TRUTH CITY - DIGITAL AWARENESS ---
  {
    id: 'dig_710_1',
    ageGroup: '7-10',
    objectiveKey: 'digital',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'Private Code Guardian', ar: 'حارس المعلومات الخاصة' },
    description: {
      en: 'Talk with a parent about which three things always stay private online (passwords, home address, school name) and never click urgent pop-ups alone.',
      ar: 'تحدّث مع أحد والديك عن ثلاثة أمور تبقى خاصة دائماً (كلمات المرور، عنوان المنزل، اسم المدرسة) ولا تضغط على رسائل مفاجئة وحدك.',
    },
    safetyTip: {
      en: 'If a message asks for secrets or promises instant prizes, show a parent right away.',
      ar: 'إذا طلبت رسالة أسراراً أو وعدت بجوائز سريعة، أرها لوالديك فوراً.',
    },
  },
  {
    id: 'dig_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'digital',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'Spot the Digital Trick', ar: 'كشف الخدعة الرقمية' },
    description: {
      en: 'Help a younger sibling or family member review one suspicious link or “too good to be true” message and explain how to verify the real sender.',
      ar: 'ساعد أخاً أصغر أو فرداً من عائلتك على فحص رسالة «تبدو رائعة لدرجة يصعب تصديقها» واشرح كيف نتحقق من المرسل الحقيقي.',
    },
    safetyTip: {
      en: 'Never share personal info, passwords, or verification codes with anyone online.',
      ar: 'لا تشارك أبداً معلوماتك الشخصية أو كلمات المرور أو رموز التحقق مع أي شخص عبر الإنترنت.',
    },
  },

  // --- LEVEL 6: CHOICE KINGDOM - RESOLVING ARGUMENTS ---
  {
    id: 'pea_710_1',
    ageGroup: '7-10',
    objectiveKey: 'peace',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'Two Sides, One Bridge', ar: 'رأيان وجسر واحد' },
    description: {
      en: 'During a disagreement about what game or activity to play today, help everyone share one turn-taking plan so both sides feel heard.',
      ar: 'أثناء اختلاف حول اللعبة أو النشاط اليوم، ساعد الجميع على وضع خطة عادلة لتبادل الأدوار يشعر فيها الكل بالتقدير.',
    },
    safetyTip: {
      en: 'Keep voices calm and involve an adult if an argument starts feeling unfair or heated.',
      ar: 'حافظ على هدوء الصوت وأشرك شخصاً بالغاً إذا اشتد الخلاف.',
    },
  },
  {
    id: 'pea_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'peace',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'The Peacemaker Question', ar: 'سؤال صانع السلام' },
    description: {
      en: 'When two friends disagree today, ask each of them “What matters most to you in this?” to uncover hidden worries and build a fair compromise.',
      ar: 'عندما يختلف صديقان اليوم، اسأل كلاً منهما: «ما أهم شيء يقلقك هنا؟» لاكتشاف السبب الحقيقي وبناء حل وسط عادل.',
    },
    safetyTip: {
      en: 'Healthy mediation listens to both sides without taking unfair sides or blaming.',
      ar: 'الوساطة الصحية تستمع للطرفين دون تحيز أو لوم قاسٍ.',
    },
  },

  // --- LEVEL 7: CHOICE KINGDOM - RESPONSIBLE STEWARDSHIP ---
  {
    id: 'ste_710_1',
    ageGroup: '7-10',
    objectiveKey: 'stewardship',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'Leave It Brighter Than Before', ar: 'اترك المكان أجمل مما كان' },
    description: {
      en: 'Pick up stray items, water a plant, or tidy a shared room or park bench with family today—and encourage someone nervous to take one brave step!',
      ar: 'رتّب غرضاً مبعثراً أو اسقِ نبتة أو نظّف مساحة مشتركة مع عائلتك اليوم—وشجّع شخصاً متردداً على خطوة شجاعة!',
    },
    safetyTip: {
      en: 'Clean up safely alongside family or teachers and wash hands afterward.',
      ar: 'قم بأعمال الترتيب بأمان مع العائلة أو المعلم واغسل يديك بعدها.',
    },
  },
  {
    id: 'ste_1115_1',
    ageGroup: '11-15',
    objectiveKey: 'stewardship',
    preferredTraits: ['empathetic', 'observant', 'supportive', 'hesitant', 'independent'],
    title: { en: 'Guardian of Shared Spaces', ar: 'حارس المساحات المشتركة' },
    description: {
      en: 'Take responsibility for caring for a shared environment at home or school today without being asked, and invite a friend to join your effort.',
      ar: 'بادر اليوم بتحمل مسؤولية العناية بمكان مشترك في المنزل أو المدرسة دون أن يطلب منك أحد، وادعُ صديقاً للمشاركة.',
    },
    safetyTip: {
      en: 'Handle shared clean-up projects safely within supervised home or school spaces.',
      ar: 'نفّذ مبادرات العناية بالمكان بأمان داخل المنزل أو المدرسة.',
    },
  },
];

export function selectRuleBasedMission(params: {
  ageGroup: AgeGroup;
  levelId: LevelId;
  lastChoice: ChoiceKey;
}): { mission: CuratedMission; personalNote: LocalizedText } {
  const objectiveMap: Record<LevelId, CuratedMission['objectiveKey']> = {
    1: 'empathy',
    2: 'cooperation',
    3: 'support',
    4: 'truth',
    5: 'digital',
    6: 'peace',
    7: 'stewardship',
  };

  const traitMap: Record<LevelId, Record<ChoiceKey, 'empathetic' | 'observant' | 'hesitant' | 'independent' | 'supportive'>> = {
    1: { A: 'empathetic', B: 'hesitant', C: 'observant' },
    2: { A: 'empathetic', B: 'independent', C: 'hesitant' },
    3: { A: 'supportive', B: 'hesitant', C: 'independent' },
    4: { A: 'observant', B: 'hesitant', C: 'independent' },
    5: { A: 'supportive', B: 'hesitant', C: 'independent' },
    6: { A: 'empathetic', B: 'independent', C: 'hesitant' },
    7: { A: 'supportive', B: 'hesitant', C: 'independent' },
  };

  const objectiveKey = objectiveMap[params.levelId];
  const trait = traitMap[params.levelId][params.lastChoice];

  const candidates = CURATED_MISSIONS.filter(
    (m) => m.ageGroup === params.ageGroup && m.objectiveKey === objectiveKey
  );

  const exactMatch = candidates.find((m) => m.preferredTraits.includes(trait)) || candidates[0] || CURATED_MISSIONS[0];

  const noteByTrait: Record<string, LocalizedText> = {
    empathetic: {
      en: `Matched for ages ${params.ageGroup} because your warm choice showed care for others’ feelings.`,
      ar: `تم اختيار هذه المهمة للفئة العمرية ${params.ageGroup} لأن اختيارك الدافئ أظهر اهتماماً بمشاعر الآخرين.`,
    },
    observant: {
      en: `Matched for ages ${params.ageGroup} because you took time to ask and listen deeply.`,
      ar: `تم اختيار هذه المهمة للفئة العمرية ${params.ageGroup} لأنك أخذت وقتاً للسؤال والإصغاء بعمق.`,
    },
    supportive: {
      en: `Matched for ages ${params.ageGroup} because you stood beside a friend and chose safe support.`,
      ar: `تم اختيار هذه المهمة للفئة العمرية ${params.ageGroup} لأنك وقفت بجانب صديق واخترت الدعم الآمن.`,
    },
    independent: {
      en: `Matched for ages ${params.ageGroup} to gently practice leaning on teamwork and shared support.`,
      ar: `تم اختيار هذه المهمة للفئة العمرية ${params.ageGroup} للتدرّب بلطف على التعاون والدعم المشترك.`,
    },
    hesitant: {
      en: `Matched for ages ${params.ageGroup} as a gentle, comfortable step to build confidence in kindness.`,
      ar: `تم اختيار هذه المهمة للفئة العمرية ${params.ageGroup} كخطوة لطيفة ومريحة لبناء الثقة في المبادرة باللطف.`,
    },
  };

  return {
    mission: exactMatch,
    personalNote: noteByTrait[trait],
  };
}
