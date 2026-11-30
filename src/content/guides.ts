import type { Bi } from '@/lib/i18n'

/**
 * Guides. Body format: blank line between blocks, "## " for headings, "- " for list items,
 * [[term-key]] for glossary terms (rendered with brackets, element badge and popup).
 * reviewedBy stays null until a registered TCM practitioner signs it off.
 */
export type Guide = {
  slug: string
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
    slug: 'clear-dampness-daily',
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
