export const LANGS = ['en', 'zh'] as const
export type Lang = (typeof LANGS)[number]
export type Bi = { en: string; zh: string }

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v)
export const other = (l: Lang): Lang => (l === 'en' ? 'zh' : 'en')
export const htmlLang = (l: Lang) => (l === 'en' ? 'en' : 'zh-Hans')

/** Pick the right language from a bilingual value. */
export const tr = (v: Bi, l: Lang) => v[l]

/** "Liver (肝)" in English, "肝（Liver）" in Chinese. */
export const bracket = (v: Bi, l: Lang) => (l === 'en' ? `${v.en} (${v.zh})` : `${v.zh}（${v.en}）`)

export const ui = {
  siteName: { en: 'TCM Daily', zh: '中医日日养' },
  tagline: { en: 'One simple habit a day, the Traditional Chinese Medicine way', zh: '每天一个简单的中医养生习惯' },
  today: { en: 'Today', zh: '今日' },
  teas: { en: 'Teas & Food', zh: '茶饮与食疗' },
  learn: { en: 'Learn', zh: '学中医' },
  quiz: { en: 'Body-type quiz', zh: '体质测试' },
  quizShort: { en: 'Quiz', zh: '体质' },
  search: { en: 'Search', zh: '搜索' },
  guides: { en: 'Articles', zh: '相关文章' },
  glossary: { en: 'Organs & terms', zh: '脏腑与术语' },
  clock: { en: 'Organ clock', zh: '子午流注' },
  seasons: { en: 'Solar terms', zh: '二十四节气' },
  about: { en: 'About', zh: '关于' },
  element: { en: 'Element', zh: '五行' },
  organs: { en: 'Related organs', zh: '相关脏腑' },
  organ: { en: 'Organ', zh: '脏腑' },
  symptom: { en: 'Symptom', zh: '症状' },
  readMore: { en: 'Read more', zh: '查看详情' },
  disclaimer: {
    en: 'For general wellness education only. Not a diagnosis or a substitute for medical care. Check with a registered TCM practitioner or doctor before taking herbs, especially if pregnant, breastfeeding, on medication or unwell.',
    zh: '仅供日常养生参考，不构成诊断，也不能代替医疗。服用药材前请先咨询注册中医师或医生，尤其是孕妇、哺乳期、正在服药或身体不适者。',
  },
  awaitingReview: { en: 'Sample content · awaiting practitioner review', zh: '示例内容 · 待中医师审核' },
} satisfies Record<string, Bi>
