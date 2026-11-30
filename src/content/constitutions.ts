import type { Bi } from '@/lib/i18n'

/** The nine body constitutions (九种体质). Simple self-check; not a diagnosis. */
export type ConstitutionKey = 'balanced' | 'qi' | 'yang' | 'yin' | 'phlegm' | 'dampheat' | 'blood' | 'qistag' | 'sensitive'

export type Constitution = { key: ConstitutionKey; name: Bi; signs: Bi; care: Bi; teas: string[]; related?: string }

export const CONSTITUTIONS: Constitution[] = [
  { key: 'balanced', name: { en: 'Balanced', zh: '平和质' }, teas: ['goji', 'red-date'],
    signs: { en: 'Good energy, sleep and appetite; adapts well to weather changes.', zh: '精力充沛、睡眠和胃口好，能适应气候变化。' },
    care: { en: 'Keep doing what works: regular sleep, varied food, eating with the season.', zh: '保持现有好习惯：规律作息、饮食多样、顺应季节。' } },
  { key: 'qi', name: { en: 'Qi deficient', zh: '气虚质' }, teas: ['astragalus', 'red-date'], related: 'qi-deficiency',
    signs: { en: 'Tire easily, short of breath, catch colds often, soft voice.', zh: '容易疲倦、气短、常感冒、说话声音低。' },
    care: { en: 'Rest well, avoid over-exertion, gentle exercise like walking or tai chi, warm cooked meals.', zh: '充分休息、避免过劳，散步或太极等温和运动，多吃温热熟食。' } },
  { key: 'yang', name: { en: 'Yang deficient', zh: '阳虚质' }, teas: ['ginger', 'red-date'], related: 'cold-limbs',
    signs: { en: 'Cold hands and feet, dislike cold, prefer hot drinks.', zh: '手脚冰凉、怕冷、喜欢热饮。' },
    care: { en: 'Keep the back, belly and feet warm; no iced drinks; morning sun and movement.', zh: '注意背部、腹部和双脚保暖；不喝冰饮；多晒早晨的太阳、多活动。' } },
  { key: 'yin', name: { en: 'Yin deficient', zh: '阴虚质' }, teas: ['goji', 'chrysanthemum'], related: 'dry-cough',
    signs: { en: 'Dry mouth and skin, warm palms and soles, restless at night.', zh: '口干、皮肤干、手脚心发热、夜间烦躁。' },
    care: { en: 'Sleep before 11 pm, cut spicy and fried food, eat pear, lily bulb and white fungus.', zh: '晚上11点前入睡，少吃辛辣油炸，多吃梨、百合、银耳。' } },
  { key: 'phlegm', name: { en: 'Phlegm-damp', zh: '痰湿质' }, teas: ['chen-pi', 'coix-seed'], related: 'dampness',
    signs: { en: 'Heavy body, oily skin, thick tongue coating, tend to gain weight around the belly.', zh: '身体沉重、皮肤油腻、舌苔厚腻、腹部容易长肉。' },
    care: { en: 'Fewer sweets and greasy food, regular exercise, light dinners.', zh: '少吃甜食和油腻食物，规律运动，晚餐清淡。' } },
  { key: 'dampheat', name: { en: 'Damp-heat', zh: '湿热质' }, teas: ['chrysanthemum', 'coix-seed'], related: 'dampness',
    signs: { en: 'Oily face, acne, bitter taste in the mouth, sticky or smelly stools.', zh: '面部油光、易长痘、口苦、大便黏滞或气味重。' },
    care: { en: 'Avoid alcohol, fried and spicy food; drink enough water; keep skin clean.', zh: '少喝酒、少吃煎炸辛辣，多喝水，保持皮肤清洁。' } },
  { key: 'blood', name: { en: 'Blood stasis', zh: '血瘀质' }, teas: ['rose-bud'],
    signs: { en: 'Dull complexion, bruise easily, dark lips, fixed aches.', zh: '面色晦暗、容易瘀青、唇色偏暗、身体有固定部位疼痛。' },
    care: { en: 'Move every day, keep warm, avoid sitting for long stretches.', zh: '每天活动，注意保暖，避免久坐。' } },
  { key: 'qistag', name: { en: 'Qi stagnation', zh: '气郁质' }, teas: ['rose-bud', 'chen-pi'], related: 'liver',
    signs: { en: 'Often stressed or low, sigh a lot, tight chest or sides.', zh: '常感压力大或情绪低落、爱叹气、胸胁胀闷。' },
    care: { en: 'Talk things out, get outdoors, regular exercise, music and hobbies.', zh: '多倾诉、多到户外、规律运动、培养兴趣爱好。' } },
  { key: 'sensitive', name: { en: 'Sensitive (allergic)', zh: '特禀质' }, teas: ['astragalus'],
    signs: { en: 'Allergies, sneezing or itchy skin with weather, food or pollen changes.', zh: '容易过敏，遇天气、食物或花粉变化会打喷嚏或皮肤痒。' },
    care: { en: 'Know your triggers, keep a steady routine, and check with a doctor before trying new herbs.', zh: '了解自己的过敏源，作息规律，尝试新药材前先咨询医生。' } },
]

export const CONSTITUTION_MAP = Object.fromEntries(CONSTITUTIONS.map((c) => [c.key, c])) as Record<ConstitutionKey, Constitution>

/** Two questions per non-balanced type. Answers: 0 rarely, 1 sometimes, 2 often. */
export const QUESTIONS: { type: Exclude<ConstitutionKey, 'balanced'>; q: Bi }[] = [
  { type: 'qi', q: { en: 'Do you tire easily or feel short of breath?', zh: '您容易疲倦或气短吗？' } },
  { type: 'qi', q: { en: 'Do you catch colds more easily than others?', zh: '您比别人更容易感冒吗？' } },
  { type: 'yang', q: { en: 'Are your hands and feet cold?', zh: '您手脚冰凉吗？' } },
  { type: 'yang', q: { en: 'Do you feel uncomfortable after cold food or drinks?', zh: '吃喝生冷食物后您会不舒服吗？' } },
  { type: 'yin', q: { en: 'Do you have a dry mouth, throat or skin?', zh: '您口干、咽干或皮肤干燥吗？' } },
  { type: 'yin', q: { en: 'Do your palms or soles feel hot?', zh: '您手心脚心发热吗？' } },
  { type: 'phlegm', q: { en: 'Does your body feel heavy or sluggish?', zh: '您感觉身体沉重、不清爽吗？' } },
  { type: 'phlegm', q: { en: 'Is your belly soft and full, or your tongue coating thick?', zh: '您腹部松软肥满，或舌苔厚腻吗？' } },
  { type: 'dampheat', q: { en: 'Is your face oily or prone to acne?', zh: '您面部油腻或容易长痘吗？' } },
  { type: 'dampheat', q: { en: 'Do you have a bitter taste in your mouth?', zh: '您感到口苦吗？' } },
  { type: 'blood', q: { en: 'Do you bruise easily?', zh: '您皮肤容易出现瘀青吗？' } },
  { type: 'blood', q: { en: 'Is your complexion dull or your lips dark?', zh: '您面色晦暗或唇色偏暗吗？' } },
  { type: 'qistag', q: { en: 'Do you often feel stressed, low or worried?', zh: '您经常感到压力大、情绪低落或忧虑吗？' } },
  { type: 'qistag', q: { en: 'Do you sigh often or feel tightness in the chest?', zh: '您经常叹气或感到胸闷吗？' } },
  { type: 'sensitive', q: { en: 'Do you sneeze or get a blocked nose without having a cold?', zh: '没有感冒时您也会打喷嚏或鼻塞吗？' } },
  { type: 'sensitive', q: { en: 'Do you react to certain foods, pollen or weather changes?', zh: '您对某些食物、花粉或天气变化过敏吗？' } },
]

/** Highest-scoring types (score ≥ 3 of 4). None qualify → balanced. */
export function scoreQuiz(answers: number[]): ConstitutionKey[] {
  const totals = new Map<ConstitutionKey, number>()
  QUESTIONS.forEach((q, i) => totals.set(q.type, (totals.get(q.type) ?? 0) + (answers[i] ?? 0)))
  const max = Math.max(...totals.values())
  if (max < 3) return ['balanced']
  return [...totals.entries()].filter(([, v]) => v === max).map(([k]) => k)
}
