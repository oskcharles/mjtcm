import type { Bi } from '@/lib/i18n'

/** Organ clock (子午流注): 12 two-hour windows. */
export type Period = { branch: string; start: number; organ: string; tip: Bi }

export const CLOCK: Period[] = [
  { branch: '子', start: 23, organ: 'gallbladder', tip: { en: 'Be asleep. TCM treats this as the start of renewal.', zh: '应已入睡，中医认为此时是身体修复的开始。' } },
  { branch: '丑', start: 1, organ: 'liver', tip: { en: 'Deep sleep lets the liver store and refresh blood.', zh: '深睡让肝藏血、养血。' } },
  { branch: '寅', start: 3, organ: 'lungs', tip: { en: 'Keep the bedroom warm and the air fresh.', zh: '卧室保持温暖、空气流通。' } },
  { branch: '卯', start: 5, organ: 'large-intestine', tip: { en: 'Wake, drink a glass of warm water, empty the bowels.', zh: '起床喝一杯温水，养成排便习惯。' } },
  { branch: '辰', start: 7, organ: 'stomach', tip: { en: 'Eat a warm breakfast. This is the best meal of the day.', zh: '吃温热的早餐，这是一天中最重要的一餐。' } },
  { branch: '巳', start: 9, organ: 'spleen', tip: { en: 'Peak digestion and focus. Do your hardest work.', zh: '消化与专注力最佳，适合处理最难的工作。' } },
  { branch: '午', start: 11, organ: 'heart', tip: { en: 'Light lunch, then a 15–20 minute rest.', zh: '午餐清淡，饭后小憩15–20分钟。' } },
  { branch: '未', start: 13, organ: 'small-intestine', tip: { en: 'Let lunch digest; sip warm water.', zh: '让午餐好好消化，小口喝温水。' } },
  { branch: '申', start: 15, organ: 'bladder', tip: { en: 'Drink water and move: a short walk is ideal.', zh: '多喝水、多活动，散步最好。' } },
  { branch: '酉', start: 17, organ: 'kidneys', tip: { en: 'Slow down. Eat dinner early and lightly.', zh: '放慢节奏，晚餐早吃、少吃。' } },
  { branch: '戌', start: 19, organ: 'pericardium', tip: { en: 'Relax with family; keep the mood calm.', zh: '与家人放松，保持心情平和。' } },
  { branch: '亥', start: 21, organ: 'sanjiao', tip: { en: 'Screens off, warm foot soak, prepare for sleep.', zh: '关掉屏幕，温水泡脚，准备入睡。' } },
]

export const periodAt = (hour: number) =>
  CLOCK.find((p) => {
    const end = (p.start + 2) % 24
    return p.start < end ? hour >= p.start && hour < end : hour >= p.start || hour < end
  })!

export const fmtRange = (p: Period) => `${String(p.start).padStart(2, '0')}:00–${String((p.start + 2) % 24).padStart(2, '0')}:00`
