import type { Bi } from '@/lib/i18n'

export type Need = 'energy' | 'sleep' | 'digestion' | 'eyes' | 'stress' | 'dampness' | 'cold'
export type Temp = 'warming' | 'neutral' | 'cooling'
export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export const NEEDS: Record<Need, Bi> = {
  energy: { en: 'Energy', zh: '补气提神' },
  sleep: { en: 'Sleep', zh: '安神助眠' },
  digestion: { en: 'Digestion', zh: '消化' },
  eyes: { en: 'Tired eyes', zh: '护眼' },
  stress: { en: 'Stress & mood', zh: '舒压解郁' },
  dampness: { en: 'Dampness', zh: '祛湿' },
  cold: { en: 'Feeling cold', zh: '怕冷' },
}
export const TEMPS: Record<Temp, Bi> = {
  warming: { en: 'Warming', zh: '温性' },
  neutral: { en: 'Neutral', zh: '平性' },
  cooling: { en: 'Cooling', zh: '凉性' },
}
export const SEASONS: Record<Season, Bi> = {
  spring: { en: 'Spring', zh: '春' },
  summer: { en: 'Summer', zh: '夏' },
  autumn: { en: 'Autumn', zh: '秋' },
  winter: { en: 'Winter', zh: '冬' },
}
export const seasonOfMonth = (m: number): Season => (m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'summer' : m >= 8 && m <= 10 ? 'autumn' : 'winter')

export type Herb = {
  slug: string
  temp: Temp
  needs: Need[]
  seasons: Season[]
  name: Bi
  pinyin: string
  nature: Bi // 性
  taste: Bi // 味
  organs: string[] // 归经 (glossary keys)
  helps: Bi // supports … (may contain [[term]] tokens)
  prep: {
    amount: Bi
    water: Bi
    steep: Bi
    perDay: Bi
    bestTime: Bi
    duration: Bi
  }
  avoid: Bi
  pairs?: string[]
}

export const HERBS: Herb[] = [
  { slug: 'goji', temp: 'neutral', needs: ['eyes', 'energy'], seasons: ['spring', 'summer', 'autumn', 'winter'], name: { en: 'Goji berry', zh: '枸杞' }, pinyin: 'gǒu qǐ', nature: { en: 'Neutral', zh: '平' }, taste: { en: 'Sweet', zh: '甘' }, organs: ['liver', 'kidneys'],
    helps: { en: 'Nourishes the [[liver]] and [[kidneys]]; a daily friend for [[dry-eyes]].', zh: '滋补[[liver]]与[[kidneys]]，日常缓解[[dry-eyes]]。' },
    prep: { amount: { en: '10–15 g (a small handful)', zh: '10–15克（一小把）' }, water: { en: 'Hot water, about 90 °C', zh: '热水，约90°C' }, steep: { en: '10 minutes, covered; eat the berries', zh: '加盖焖10分钟，枸杞可一并吃掉' }, perDay: { en: '1–2 cups', zh: '1–2杯' }, bestTime: { en: 'Morning or afternoon', zh: '上午或下午' }, duration: { en: 'Daily, ongoing', zh: '可长期每日饮用' } },
    avoid: { en: 'Diarrhoea or a cold, damp stomach; people on warfarin should check with a doctor first.', zh: '腹泻或脾胃寒湿者慎用；服用华法林者请先咨询医生。' }, pairs: ['chrysanthemum', 'red-date'] },
  { slug: 'chrysanthemum', temp: 'cooling', needs: ['eyes', 'stress'], seasons: ['spring', 'summer', 'autumn'], name: { en: 'Chrysanthemum', zh: '菊花' }, pinyin: 'jú huā', nature: { en: 'Slightly cold', zh: '微寒' }, taste: { en: 'Sweet, bitter', zh: '甘、苦' }, organs: ['liver', 'lungs'],
    helps: { en: 'Clears heat from the [[liver]]; soothes tired eyes after screens.', zh: '清[[liver]]热，缓解看屏幕后的眼疲劳。' },
    prep: { amount: { en: '5–6 flowers (about 3 g)', zh: '5–6朵（约3克）' }, water: { en: 'Hot water, 85–90 °C', zh: '热水，85–90°C' }, steep: { en: '5 minutes; refill 2–3 times', zh: '5分钟，可续水2–3次' }, perDay: { en: '1–2 cups', zh: '1–2杯' }, bestTime: { en: 'Afternoon', zh: '下午' }, duration: { en: 'Up to 2 weeks, then pause', zh: '连续饮用不超过2周后暂停' } },
    avoid: { en: 'Cold-natured: avoid with a cold stomach, loose stools or during menstruation if you feel cold.', zh: '性偏寒：胃寒、大便稀溏或经期怕冷者不宜。' }, pairs: ['goji'] },
  { slug: 'astragalus', temp: 'warming', needs: ['energy'], seasons: ['autumn', 'winter'], name: { en: 'Astragalus root', zh: '黄芪' }, pinyin: 'huáng qí', nature: { en: 'Slightly warm', zh: '微温' }, taste: { en: 'Sweet', zh: '甘' }, organs: ['spleen', 'lungs'],
    helps: { en: 'Builds qi for people with [[qi-deficiency]]: tired easily, catch colds often.', zh: '补气，适合[[qi-deficiency]]人群：容易疲倦、常感冒。' },
    prep: { amount: { en: '10 g (5–6 slices)', zh: '10克（5–6片）' }, water: { en: 'Boiling water', zh: '沸水' }, steep: { en: '15–20 minutes, covered (a thermos works well)', zh: '加盖焖15–20分钟（用保温杯更好）' }, perDay: { en: '1 cup', zh: '1杯' }, bestTime: { en: 'Morning', zh: '上午' }, duration: { en: '2–4 weeks, then review', zh: '2–4周后视情况调整' } },
    avoid: { en: 'Skip during a cold, fever or sore throat. Check with a doctor if you have an autoimmune condition or take immune-suppressing drugs.', zh: '感冒、发烧或咽喉肿痛时暂停。有自身免疫疾病或服用免疫抑制剂者请先咨询医生。' }, pairs: ['red-date'] },
  { slug: 'red-date', temp: 'warming', needs: ['energy', 'sleep', 'cold'], seasons: ['spring', 'summer', 'autumn', 'winter'], name: { en: 'Red date (jujube)', zh: '红枣' }, pinyin: 'hóng zǎo', nature: { en: 'Warm', zh: '温' }, taste: { en: 'Sweet', zh: '甘' }, organs: ['spleen', 'stomach'],
    helps: { en: 'Warms the [[spleen]] and nourishes blood; calms the mind.', zh: '温补[[spleen]]、养血安神。' },
    prep: { amount: { en: '3–5 dates, pitted and torn open', zh: '3–5颗，去核撕开' }, water: { en: 'Boiling water', zh: '沸水' }, steep: { en: '15 minutes, covered', zh: '加盖焖15分钟' }, perDay: { en: '1 cup', zh: '1杯' }, bestTime: { en: 'Morning', zh: '上午' }, duration: { en: 'Daily, ongoing', zh: '可长期每日饮用' } },
    avoid: { en: 'Limit with [[bloating]], heavy [[dampness]] or high blood sugar.', zh: '[[bloating]]、[[dampness]]较重或血糖偏高者少用。' }, pairs: ['astragalus', 'ginger', 'goji'] },
  { slug: 'ginger', temp: 'warming', needs: ['cold', 'digestion'], seasons: ['autumn', 'winter'], name: { en: 'Fresh ginger', zh: '生姜' }, pinyin: 'shēng jiāng', nature: { en: 'Warm', zh: '温' }, taste: { en: 'Pungent', zh: '辛' }, organs: ['lungs', 'spleen', 'stomach'],
    helps: { en: 'Warms the [[stomach]]; helps [[cold-limbs]] and early chills.', zh: '温[[stomach]]散寒，改善[[cold-limbs]]和受凉初期不适。' },
    prep: { amount: { en: '3–4 thin slices', zh: '3–4薄片' }, water: { en: 'Boiling water', zh: '沸水' }, steep: { en: '10 minutes', zh: '10分钟' }, perDay: { en: '1 cup', zh: '1杯' }, bestTime: { en: 'Morning only (not at night)', zh: '只在上午喝（晚上不宜）' }, duration: { en: 'Cool months, or as needed', zh: '天冷时或需要时饮用' } },
    avoid: { en: 'Dry mouth, sore throat or other heat signs. Check with a doctor if on blood thinners.', zh: '口干、咽痛等上火症状时不宜。服用抗凝药者请先咨询医生。' }, pairs: ['red-date'] },
  { slug: 'chen-pi', temp: 'warming', needs: ['digestion', 'dampness'], seasons: ['spring', 'summer', 'autumn', 'winter'], name: { en: 'Aged tangerine peel', zh: '陈皮' }, pinyin: 'chén pí', nature: { en: 'Warm', zh: '温' }, taste: { en: 'Pungent, bitter', zh: '辛、苦' }, organs: ['spleen', 'lungs'],
    helps: { en: 'Moves qi, eases [[bloating]] and dries [[dampness]].', zh: '理气健脾，缓解[[bloating]]，燥[[dampness]]。' },
    prep: { amount: { en: '3–5 g (a few pieces)', zh: '3–5克（几小片）' }, water: { en: 'Boiling water', zh: '沸水' }, steep: { en: '10 minutes; refill once', zh: '10分钟，可续水一次' }, perDay: { en: '1–2 cups', zh: '1–2杯' }, bestTime: { en: 'After meals', zh: '饭后' }, duration: { en: 'As needed', zh: '需要时饮用' } },
    avoid: { en: 'Dry cough or a dry, red tongue (yin deficiency).', zh: '干咳或舌红少津（阴虚）者不宜。' } },
  { slug: 'rose-bud', temp: 'warming', needs: ['stress'], seasons: ['spring'], name: { en: 'Rose bud', zh: '玫瑰花' }, pinyin: 'méi guī huā', nature: { en: 'Warm', zh: '温' }, taste: { en: 'Sweet, slightly bitter', zh: '甘、微苦' }, organs: ['liver'],
    helps: { en: 'Soothes the [[liver]] and lifts mood under stress.', zh: '疏[[liver]]解郁，缓解压力、舒畅情绪。' },
    prep: { amount: { en: '5–6 buds (about 3 g)', zh: '5–6朵（约3克）' }, water: { en: 'Hot water, about 85 °C', zh: '热水，约85°C' }, steep: { en: '5 minutes', zh: '5分钟' }, perDay: { en: '1 cup', zh: '1杯' }, bestTime: { en: 'Afternoon', zh: '下午' }, duration: { en: 'As needed', zh: '需要时饮用' } },
    avoid: { en: 'Avoid in pregnancy and with heavy periods.', zh: '孕妇及月经量多者不宜。' } },
  { slug: 'coix-seed', temp: 'cooling', needs: ['dampness'], seasons: ['spring', 'summer'], name: { en: "Job's tears (coix seed)", zh: '薏米' }, pinyin: 'yì mǐ', nature: { en: 'Slightly cold', zh: '微寒' }, taste: { en: 'Sweet, bland', zh: '甘、淡' }, organs: ['spleen', 'lungs'],
    helps: { en: 'Drains [[dampness]]. Dry-roast first to soften its cooling nature.', zh: '利水祛[[dampness]]。先干炒可减轻其寒性。' },
    prep: { amount: { en: '30 g, dry-roasted until golden', zh: '30克，干锅炒至微黄' }, water: { en: '1 litre boiling water', zh: '1升沸水' }, steep: { en: 'Simmer 30 minutes (cooking, not steeping)', zh: '小火煮30分钟（需煮，不宜只泡）' }, perDay: { en: '2 cups', zh: '2杯' }, bestTime: { en: 'Daytime', zh: '白天' }, duration: { en: '1–2 weeks in humid weather', zh: '潮湿季节连续1–2周' } },
    avoid: { en: 'Avoid in pregnancy. Not for people with dry stools or who feel cold easily, unless roasted.', zh: '孕妇不宜。大便干结或怕冷者需炒过再用。' } },
]

export const HERB_MAP = Object.fromEntries(HERBS.map((h) => [h.slug, h]))
