import type { Bi } from '@/lib/i18n'

/**
 * Guides. Body format: blank line between blocks, "## " for headings, "- " for list items,
 * [[term-key]] for glossary terms (rendered with brackets, element badge and popup).
 * reviewedBy stays null until a registered TCM practitioner signs it off.
 */
export type SeriesKey = 'foundations' | 'elements' | 'causes' | 'diagnosis' | 'practice'

/** Learn is organised into five series, read in this order. */
export const SERIES: { key: SeriesKey; name: Bi; blurb: Bi }[] = [
  { key: 'foundations', name: { en: 'Foundations', zh: '基础入门' }, blurb: { en: 'Yin and yang, qi, and how TCM sees the body.', zh: '阴阳、气，以及中医如何看待身体。' } },
  { key: 'elements', name: { en: 'Five elements & organs', zh: '五行与脏腑' }, blurb: { en: 'Wood, Fire, Earth, Metal, Water and the organs they govern.', zh: '木、火、土、金、水，以及各自对应的脏腑。' } },
  { key: 'causes', name: { en: 'Why we get sick', zh: '病从何来' }, blurb: { en: 'Weather, food, emotions and lifestyle: what tips the balance.', zh: '气候、饮食、情绪与作息：是什么打破了平衡。' } },
  { key: 'diagnosis', name: { en: 'Diagnosis', zh: '中医诊断' }, blurb: { en: 'Looking, listening, asking and feeling the pulse.', zh: '望、闻、问、切。' } },
  { key: 'practice', name: { en: 'Daily practice', zh: '日常养生' }, blurb: { en: 'Small habits, teas and foods for every day.', zh: '每天的小习惯、茶饮和食物。' } },
]

export type Guide = {
  slug: string
  series: SeriesKey
  order: number
  /** One tea (herb slug) and one related glossary topic, shown as next steps at the end. */
  tea: string
  related: string
  title: Bi
  summary: Bi
  date: string
  reviewedBy: string | null
  terms: string[]
  body: Bi
  action: Bi
}

export const GUIDES: Guide[] = [
  {
    slug: 'what-is-tcm',
    series: 'foundations',
    order: 1,
    tea: 'red-date',
    related: 'qi-deficiency',
    date: '2026-11-30',
    reviewedBy: null,
    terms: [],
    title: { en: 'Start here: TCM in five minutes', zh: '从这里开始：五分钟认识中医' },
    summary: { en: 'Yin and yang, qi, and why TCM is about daily balance.', zh: '阴阳、气，以及为什么中医重在日常平衡。' },
    body: {
      en: `Traditional Chinese Medicine (TCM) sees health as balance. When yin (cool, calm, nourishing) and yang (warm, active, moving) are in balance and qi (vital energy) flows freely, the body looks after itself.

## Three ideas to remember

- **Balance, not fighting.** TCM asks what has tipped out of balance, not only what the symptom is.
- **Patterns, not single symptoms.** Two people who are both tired may need different care. One may have [[qi-deficiency]]; another may be held back by [[dampness]].
- **Daily habits matter most.** Sleep, food, warmth and calm do more than any single herb.

## Before and alongside medicine

TCM works best before problems start, and alongside modern medicine when they do. It never replaces your doctor. If you are unwell, on medication or pregnant, check with a doctor or registered TCM practitioner first.`,
      zh: `中医认为健康就是平衡。阴（凉、静、滋养）与阳（温、动、推动）平衡，气（生命能量）运行通畅，身体就能自我调养。

## 记住三个观念

- **重平衡，不对抗。**中医先问哪里失衡，而不只是看症状。
- **辨证，不只看单一症状。**同样是疲倦，有人是[[qi-deficiency]]，有人是被[[dampness]]所困，调理方法不同。
- **日常习惯最重要。**睡眠、饮食、保暖和平和的心态，比任何一味药材都更重要。

## 治未病，与西医并行

中医最擅长"治未病"，在问题出现前调养；出现问题时与现代医学并行，绝不代替医生。身体不适、正在服药或怀孕时，请先咨询医生或注册中医师。`,
    },
    action: { en: 'Today: go to bed 30 minutes earlier than usual.', zh: '今天就做：比平时早睡30分钟。' },
  },
  {
    slug: 'five-elements-daily',
    series: 'elements',
    order: 1,
    tea: 'goji',
    related: 'liver',
    date: '2026-11-30',
    reviewedBy: null,
    terms: ['liver', 'heart', 'spleen', 'lungs', 'kidneys'],
    title: { en: 'The five elements in everyday life', zh: '生活中的五行' },
    summary: { en: 'How Wood, Fire, Earth, Metal and Water map to your organs and the seasons.', zh: '木、火、土、金、水如何对应脏腑与四季。' },
    body: {
      en: `TCM groups the body and nature into five elements. Each element has a main organ, a season and a colour of food that supports it.

- Wood: the [[liver]], spring, green foods
- Fire: the [[heart]], summer, red foods
- Earth: the [[spleen]], late summer, yellow foods
- Metal: the [[lungs]], autumn, white foods
- Water: the [[kidneys]], winter, black foods

## How they work together

Each element feeds the next: Wood feeds Fire, Fire makes Earth, Earth bears Metal, Metal carries Water, Water nourishes Wood. Each also keeps another in check. When one is too strong or too weak, its neighbours feel it.

## Use it today

Eat with the season. In winter, add black sesame or black beans for the [[kidneys]]. In spring, more greens for the [[liver]].`,
      zh: `中医把人体和自然归纳为五行，每一行都有对应的主要脏腑、季节和养护食物的颜色。

- 木：[[liver]]，春季，绿色食物
- 火：[[heart]]，夏季，红色食物
- 土：[[spleen]]，长夏，黄色食物
- 金：[[lungs]]，秋季，白色食物
- 水：[[kidneys]]，冬季，黑色食物

## 五行如何相互作用

五行相生：木生火，火生土，土生金，金生水，水生木。五行也相克，彼此制约。某一行太强或太弱，相邻的脏腑都会受影响。

## 今天就用上

顺应季节饮食。冬天多吃黑芝麻、黑豆养[[kidneys]]；春天多吃绿叶菜养[[liver]]。`,
    },
    action: { en: "Today: add one food in this season's colour to a meal.", zh: '今天就做：在一餐中加入一种当季颜色的食物。' },
  },
  {
    slug: 'clear-dampness-daily',
    series: 'causes',
    order: 1,
    tea: 'coix-seed',
    related: 'spleen',
    date: '2026-11-30',
    reviewedBy: null,
    terms: ['dampness', 'spleen'],
    title: { en: 'Clear dampness with 5 daily habits', zh: '每天5个习惯，轻松祛湿气' },
    summary: { en: 'Feel heavy and sluggish in humid weather? Start with the spleen.', zh: '潮湿天气总觉得身体沉重？先从养脾开始。' },
    body: {
      en: `In humid places like Singapore and Malaysia, [[dampness]] is one of the most common complaints. TCM links it to a tired [[spleen]], which can no longer move fluids well.

## Signs to look for

- A heavy body, especially in the morning
- Sticky stools and a thick tongue coating
- A puffy face or [[bloating]] after meals

## Five daily habits

- Swap iced drinks for warm water.
- Cut down on sweets, fried food and cold fruit after dark.
- Eat warm, cooked breakfasts between 7 and 9 am, when the [[stomach]] is strongest.
- Walk for 20 minutes after dinner.
- Drink roasted Job's tears water or aged tangerine peel tea on humid days.`,
      zh: `在新加坡、马来西亚等潮湿地区，[[dampness]]是最常见的困扰之一。中医认为这与[[spleen]]运化无力、水湿停滞有关。

## 常见表现

- 身体沉重，早上尤甚
- 大便黏腻，舌苔厚腻
- 面部浮肿，或饭后[[bloating]]

## 每天五个习惯

- 用温水代替冰饮。
- 少吃甜食、油炸食物，晚上少吃寒凉水果。
- 早上7至9点[[stomach]]经当令，吃一份温热熟食早餐。
- 晚饭后散步20分钟。
- 潮湿天喝炒薏米水或陈皮茶。`,
    },
    action: { en: 'Today: replace one iced drink with warm water.', zh: '今天就做：把一杯冰饮换成温水。' },
  },
  {
    slug: 'screen-eyes-liver',
    series: 'elements',
    order: 2,
    tea: 'goji',
    related: 'liver',
    date: '2026-11-28',
    reviewedBy: null,
    terms: ['dry-eyes', 'liver'],
    title: { en: 'Screen-tired eyes? Look after your liver', zh: '看屏幕眼睛累？先养肝' },
    summary: { en: 'Why TCM links tired eyes to the liver, and a 2-minute daily tea.', zh: '为什么中医说眼累与肝有关，以及一杯2分钟就能泡好的茶。' },
    body: {
      en: `TCM says the [[liver]] "opens into the eyes". Long screen hours and late nights drain liver blood, and [[dry-eyes]] are often the first sign.

## Simple daily care

- Every 30 minutes, look at something 6 metres away for 20 seconds.
- Sleep before 11 pm so the [[gallbladder]] and [[liver]] hours fall in deep sleep.
- Eat dark leafy greens and goji berries.

## The tea

Steep a small handful of goji berries and 5 chrysanthemum flowers in hot water for 10 minutes. Drink in the afternoon.`,
      zh: `中医认为[[liver]]"开窍于目"。长时间看屏幕和熬夜会耗伤肝血，[[dry-eyes]]往往是第一个信号。

## 每日简单护理

- 每30分钟，远眺6米外的物体20秒。
- 晚上11点前入睡，让[[gallbladder]]经和[[liver]]经当令时处于深睡。
- 多吃深绿色蔬菜和枸杞。

## 推荐茶饮

一小把枸杞加5朵菊花，用热水焖10分钟，下午饮用。`,
    },
    action: { en: 'Today: set a 30-minute eye-break reminder.', zh: '今天就做：设一个每30分钟护眼提醒。' },
  },
  {
    slug: 'warm-hands-feet',
    series: 'practice',
    order: 1,
    tea: 'ginger',
    related: 'kidneys',
    date: '2026-11-25',
    reviewedBy: null,
    terms: ['cold-limbs', 'kidneys'],
    title: { en: 'Always cold hands and feet? Warm from within', zh: '手脚总是冰凉？由内而外暖起来' },
    summary: { en: 'Air-conditioned offices make it worse. Three warming habits.', zh: '空调房会加重手脚冰凉，三个温暖习惯帮到你。' },
    body: {
      en: `[[cold-limbs]] usually point to weak yang energy in the [[kidneys]] and [[spleen]]. Air-conditioning and iced drinks make it worse.

## Three warming habits

- A morning cup of ginger and red date tea (not at night).
- A 15-minute warm foot soak before bed.
- Keep a light jacket at the office and cover your ankles.`,
      zh: `[[cold-limbs]]多与[[kidneys]]、[[spleen]]阳气不足有关。空调和冰饮会让情况更严重。

## 三个温暖习惯

- 早上喝一杯姜枣茶（晚上不宜）。
- 睡前用温水泡脚15分钟。
- 办公室备一件薄外套，注意脚踝保暖。`,
    },
    action: { en: 'Tonight: soak your feet in warm water for 15 minutes.', zh: '今晚就做：温水泡脚15分钟。' },
  },
]

export const GUIDE_MAP = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))

export const inSeries = (k: SeriesKey) => GUIDES.filter((g) => g.series === k).sort((a, b) => a.order - b.order)

/** Next article: next in the same series, else the first article of the next series that has one. */
export function nextGuide(g: Guide): Guide | undefined {
  const same = inSeries(g.series)
  const i = same.findIndex((x) => x.slug === g.slug)
  if (i < same.length - 1) return same[i + 1]
  const si = SERIES.findIndex((s) => s.key === g.series)
  for (const s of SERIES.slice(si + 1)) {
    const first = inSeries(s.key)[0]
    if (first) return first
  }
  return undefined
}

export const START_HERE = 'what-is-tcm'
