import type { Bi } from '@/lib/i18n'

export type Element = '金' | '木' | '水' | '火' | '土'
export const ELEMENTS: Record<Element, { en: string; zh: string; cls: string }> = {
  金: { en: 'Metal', zh: '金', cls: 'bg-el-metal' },
  木: { en: 'Wood', zh: '木', cls: 'bg-el-wood' },
  水: { en: 'Water', zh: '水', cls: 'bg-el-water' },
  火: { en: 'Fire', zh: '火', cls: 'bg-el-fire' },
  土: { en: 'Earth', zh: '土', cls: 'bg-el-earth' },
}

type Base = { key: string; name: Bi; short: Bi; long: Bi; synonyms?: string[] }
export type Organ = Base & { kind: 'organ'; element: Element }
export type Symptom = Base & { kind: 'symptom'; organs: string[] }
export type Term = Organ | Symptom

export const TERMS: Term[] = [
  // Organs (脏腑) — every organ carries its five element
  { kind: 'organ', key: 'liver', element: '木', name: { en: 'Liver', zh: '肝' },
    short: { en: 'Stores blood and keeps qi flowing smoothly. Strained by stress and late nights.', zh: '藏血，主疏泄，使气机通畅。压力和熬夜最伤肝。' },
    long: { en: 'In TCM the Liver stores blood and keeps qi moving freely, which steadies mood and digestion. It opens into the eyes and governs the tendons. Spring is its season. Sleep before 11 pm, gentle stretching and green foods support it.', zh: '中医认为肝藏血、主疏泄，使情绪和消化顺畅。肝开窍于目，主筋，应于春季。晚上11点前入睡、适度拉伸、多吃绿色蔬菜有助养肝。' } },
  { kind: 'organ', key: 'heart', element: '火', name: { en: 'Heart', zh: '心' },
    short: { en: 'Governs blood circulation and houses the mind (shen).', zh: '主血脉，藏神。' },
    long: { en: 'The Heart moves blood and houses the shen (mind and spirit). It shows on the face and opens into the tongue. Summer is its season. Calm evenings, a short midday rest and red foods such as red dates support it.', zh: '心主血脉、藏神，其华在面，开窍于舌，应于夏季。傍晚放松、午间小憩，以及红枣等红色食物有助养心。' } },
  { kind: 'organ', key: 'spleen', element: '土', name: { en: 'Spleen', zh: '脾' },
    short: { en: 'Turns food into qi and blood and moves fluids.', zh: '主运化，把饮食化为气血并运化水湿。' },
    long: { en: 'The Spleen transforms food and drink into qi and blood and moves fluids. Cold, raw food, irregular meals and overthinking weaken it, which can lead to dampness. Warm cooked meals and yellow foods such as millet and pumpkin support it.', zh: '脾主运化，把饮食转化为气血，并运化水湿。生冷食物、饮食不规律和思虑过度会伤脾，导致湿气内生。温热熟食及小米、南瓜等黄色食物有助健脾。' }, synonyms: ['脾胃'] },
  { kind: 'organ', key: 'lungs', element: '金', name: { en: 'Lungs', zh: '肺' },
    short: { en: 'Governs breathing and qi, and protects the body surface.', zh: '主气司呼吸，主皮毛，护卫体表。' },
    long: { en: 'The Lungs govern breath and qi and spread protective qi to the skin. They open into the nose and are sensitive to dryness. Autumn is their season. Deep breathing and white foods such as pear and white fungus support them.', zh: '肺主气、司呼吸，宣发卫气于皮毛，开窍于鼻，喜润恶燥，应于秋季。深呼吸，以及梨、银耳等白色食物有助养肺。' } },
  { kind: 'organ', key: 'kidneys', element: '水', name: { en: 'Kidneys', zh: '肾' },
    short: { en: 'Store essence (jing), the root of growth, energy and ageing.', zh: '藏精，主生长发育与衰老，是先天之本。' },
    long: { en: 'The Kidneys store jing (essence), the root of growth, reproduction and ageing. They govern bones and open into the ears. Winter is their season. Keeping the lower back and feet warm, rest, and dark foods such as black beans support them.', zh: '肾藏精，主生长、生殖与衰老，主骨，开窍于耳，应于冬季。腰部和双脚保暖、充足休息，以及黑豆等黑色食物有助养肾。' }, synonyms: ['肾脏'] },
  { kind: 'organ', key: 'stomach', element: '土', name: { en: 'Stomach', zh: '胃' },
    short: { en: 'Receives and ripens food; partner of the spleen.', zh: '主受纳和腐熟水谷，与脾相表里。' },
    long: { en: 'The Stomach receives and "ripens" food before the Spleen transforms it. It prefers warm food eaten at regular times. 7 to 9 am, its peak time, is the best window for breakfast.', zh: '胃主受纳、腐熟水谷，再由脾运化。胃喜温热、定时进食。早上7至9点是胃经当令，是吃早餐的最佳时段。' } },
  { kind: 'organ', key: 'gallbladder', element: '木', name: { en: 'Gallbladder', zh: '胆' },
    short: { en: 'Stores bile and supports decision-making; partner of the liver.', zh: '贮藏胆汁，主决断，与肝相表里。' },
    long: { en: 'The Gallbladder stores and releases bile and is linked to courage and decisions. Its peak time is 11 pm to 1 am, which is why TCM stresses sleeping before 11 pm.', zh: '胆贮藏和排泄胆汁，主决断。胆经当令为晚上11点至凌晨1点，因此中医强调11点前入睡。' } },
  { kind: 'organ', key: 'small-intestine', element: '火', name: { en: 'Small intestine', zh: '小肠' },
    short: { en: 'Separates the clear from the turbid; partner of the heart.', zh: '主泌别清浊，与心相表里。' },
    long: { en: 'The Small Intestine separates what the body keeps from what it releases. It peaks from 1 to 3 pm; a light lunch makes this easier.', zh: '小肠主泌别清浊，下午1至3点当令。午餐清淡有助小肠运作。' } },
  { kind: 'organ', key: 'large-intestine', element: '金', name: { en: 'Large intestine', zh: '大肠' },
    short: { en: 'Moves waste out of the body; partner of the lungs.', zh: '主传导糟粕，与肺相表里。' },
    long: { en: 'The Large Intestine passes waste out of the body. It peaks from 5 to 7 am: a glass of warm water on waking helps.', zh: '大肠主传导糟粕，早上5至7点当令。起床后喝一杯温水有助排便。' } },
  { kind: 'organ', key: 'bladder', element: '水', name: { en: 'Bladder', zh: '膀胱' },
    short: { en: 'Stores and releases urine; partner of the kidneys.', zh: '贮尿和排尿，与肾相表里。' },
    long: { en: 'The Bladder stores and releases fluids. It peaks from 3 to 5 pm, a good time to drink water and move.', zh: '膀胱主贮尿和排尿，下午3至5点当令，宜多喝水、多活动。' } },
  { kind: 'organ', key: 'pericardium', element: '火', name: { en: 'Pericardium', zh: '心包' },
    short: { en: 'Protects the heart.', zh: '护卫心脏。' },
    long: { en: 'The Pericardium shields the Heart. It peaks from 7 to 9 pm, a time for light activity and calm.', zh: '心包代心受邪，晚上7至9点当令，宜轻松活动、保持心情平静。' } },
  { kind: 'organ', key: 'sanjiao', element: '火', name: { en: 'Triple burner', zh: '三焦' },
    short: { en: 'Coordinates water and qi through the whole body.', zh: '通调全身水道和气机。' },
    long: { en: 'The Triple Burner (San Jiao) links the upper, middle and lower body and moves water and qi. It peaks from 9 to 11 pm: wind down and prepare for sleep.', zh: '三焦连通上、中、下焦，通调水道与气机，晚上9至11点当令，宜放松准备入睡。' } },

  // Symptoms (症状) — show related organs, each with its element
  { kind: 'symptom', key: 'dampness', organs: ['spleen'], name: { en: 'Dampness', zh: '湿气' }, synonyms: ['濕氣', 'damp', '湿'],
    short: { en: 'Heavy body, sticky stool, puffy face, thick tongue coating.', zh: '身体沉重、大便黏、面部浮肿、舌苔厚腻。' },
    long: { en: 'Dampness builds when the Spleen cannot move fluids well, often from cold and sweet foods and humid weather. Cut iced drinks and sweets, eat warm cooked meals, and try Job\'s tears and aged tangerine peel.', zh: '脾运化水湿失常时湿气内生，多与生冷甜食和潮湿气候有关。少喝冰饮、少吃甜食，多吃温热熟食，可选薏米和陈皮。' } },
  { kind: 'symptom', key: 'qi-deficiency', organs: ['lungs', 'spleen'], name: { en: 'Qi deficiency', zh: '气虚' }, synonyms: ['氣虛'],
    short: { en: 'Tired easily, short of breath, sweats with little effort.', zh: '容易疲倦、气短、稍动即出汗。' },
    long: { en: 'Qi deficiency means low energy: easy fatigue, a soft voice, frequent colds. Regular sleep, gentle exercise and astragalus with red dates are common daily supports.', zh: '气虚即正气不足：易疲倦、说话无力、常感冒。规律作息、适度运动，以及黄芪红枣茶是常见的日常调养方法。' } },
  { kind: 'symptom', key: 'insomnia', organs: ['heart', 'spleen'], name: { en: 'Insomnia', zh: '失眠' },
    short: { en: 'Trouble falling or staying asleep.', zh: '难以入睡或易醒。' },
    long: { en: 'In TCM, poor sleep often reflects a restless Heart or weak Heart and Spleen. Keep screens off after 10 pm, eat dinner early, and try a warm foot soak before bed.', zh: '中医认为失眠常与心神不宁或心脾两虚有关。晚上10点后少看屏幕，晚餐早吃，睡前可用温水泡脚。' } },
  { kind: 'symptom', key: 'dry-eyes', organs: ['liver'], name: { en: 'Dry eyes', zh: '眼睛干涩' }, synonyms: ['眼干'],
    short: { en: 'Dry, tired or blurry eyes, often after screens.', zh: '眼睛干、累、视物模糊，常见于长时间看屏幕后。' },
    long: { en: 'The Liver opens into the eyes, so long screen hours and late nights show up here first. Rest the eyes every 30 minutes and try goji and chrysanthemum tea.', zh: '肝开窍于目，长时间看屏幕和熬夜最先表现在眼睛。每30分钟让眼睛休息一下，可饮枸杞菊花茶。' } },
  { kind: 'symptom', key: 'cold-limbs', organs: ['kidneys', 'spleen'], name: { en: 'Cold hands and feet', zh: '手脚冰凉' }, synonyms: ['手脚冰冷'],
    short: { en: 'Hands and feet stay cold, even indoors.', zh: '手脚经常冰冷，即使在室内也如此。' },
    long: { en: 'Often a sign of weak yang in the Kidneys and Spleen. Keep feet warm, avoid iced drinks, and try ginger and red date tea in the morning.', zh: '多与脾肾阳气不足有关。注意双脚保暖、避免冰饮，早上可喝姜枣茶。' } },
  { kind: 'symptom', key: 'bloating', organs: ['spleen', 'stomach'], name: { en: 'Bloating', zh: '腹胀' },
    short: { en: 'Full, swollen belly after meals.', zh: '饭后腹部胀满。' },
    long: { en: 'Bloating points to a slow Spleen and Stomach. Eat slower, stop at 70% full, and try aged tangerine peel tea after meals.', zh: '腹胀多因脾胃运化迟缓。细嚼慢咽、七分饱，饭后可饮陈皮茶。' } },
  { kind: 'symptom', key: 'dry-cough', organs: ['lungs'], name: { en: 'Dry cough', zh: '干咳' }, synonyms: ['乾咳'],
    short: { en: 'Cough with little or no phlegm, dry throat.', zh: '咳嗽少痰或无痰，咽喉干燥。' },
    long: { en: 'Dryness easily harms the Lungs, especially in autumn and air-conditioned rooms. Pear, white fungus and plenty of warm water help. See a doctor if it lasts more than two weeks.', zh: '燥邪易伤肺，秋季和空调房尤甚。可吃梨、银耳，多喝温水。咳嗽超过两周请就医。' } },
]

export const TERM_MAP: Record<string, Term> = Object.fromEntries(TERMS.map((t) => [t.key, t]))
export const getTerm = (key: string) => TERM_MAP[key]
export const ORGANS = TERMS.filter((t): t is Organ => t.kind === 'organ')
export const SYMPTOMS = TERMS.filter((t): t is Symptom => t.kind === 'symptom')
