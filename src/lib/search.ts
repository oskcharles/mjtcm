import { TERMS } from '@/content/glossary'
import { HERBS, NEEDS } from '@/content/herbs'
import { GUIDES } from '@/content/guides'
import { SOLAR_TERMS } from '@/content/seasons'
import { CONSTITUTIONS } from '@/content/constitutions'
import type { Bi, Lang } from './i18n'

export type Hit = { kind: 'term' | 'tea' | 'guide' | 'season' | 'type'; title: Bi; text: Bi; to: string; params: Record<string, string> }
type Doc = Hit & { hay: string }

const strip = (s: string) => s.replace(/\[\[([a-z-]+)\]\]/g, ' $1 ').replace(/\*\*/g, '')
const norm = (s: string) => s.toLowerCase().normalize('NFKC')

/** Every searchable item carries both languages plus synonyms, so either language (or Traditional forms) finds it. */
const DOCS: Doc[] = [
  ...TERMS.map((t) => ({ kind: 'term' as const, title: t.name, text: t.short, to: '/$lang/glossary/$key', params: { key: t.key },
    hay: [t.name.en, t.name.zh, t.short.en, t.short.zh, ...(t.synonyms ?? [])].join(' ') })),
  ...HERBS.map((h) => ({ kind: 'tea' as const, title: h.name, text: { en: strip(h.helps.en), zh: strip(h.helps.zh) }, to: '/$lang/teas/$slug', params: { slug: h.slug },
    hay: [h.name.en, h.name.zh, h.pinyin, strip(h.helps.en), strip(h.helps.zh), ...h.needs.flatMap((n) => [NEEDS[n].en, NEEDS[n].zh])].join(' ') })),
  ...GUIDES.map((g) => ({ kind: 'guide' as const, title: g.title, text: g.summary, to: '/$lang/learn/$slug', params: { slug: g.slug },
    hay: [g.title.en, g.title.zh, g.summary.en, g.summary.zh, strip(g.body.en), strip(g.body.zh)].join(' ') })),
  ...SOLAR_TERMS.map((s) => ({ kind: 'season' as const, title: s.name, text: s.tip, to: '/$lang/seasons', params: {},
    hay: [s.name.en, s.name.zh, s.tip.en, s.tip.zh, s.food.en, s.food.zh].join(' ') })),
  ...CONSTITUTIONS.map((c) => ({ kind: 'type' as const, title: c.name, text: c.signs, to: '/$lang/quiz', params: {},
    hay: [c.name.en, c.name.zh, c.signs.en, c.signs.zh].join(' ') })),
].map((d) => ({ ...d, hay: norm(d.hay) }))

/** Glossary synonyms expand the query: searching 濕氣 or "damp" also finds everything that says 湿气 / Dampness. */
function expand(q: string): string[] {
  const out = new Set([q])
  for (const t of TERMS) {
    const forms = [t.name.en, t.name.zh, ...(t.synonyms ?? [])].map(norm)
    if (forms.some((f) => f === q || (q.length > 2 && f.includes(q)))) forms.forEach((f) => out.add(f))
  }
  return [...out]
}

export function search(raw: string, lang: Lang): Hit[] {
  const q = norm(raw.trim())
  if (!q) return []
  const qs = expand(q)
  const titleOf = (d: Doc) => norm(d.title[lang])
  return DOCS.filter((d) => qs.some((x) => d.hay.includes(x)))
    .sort((a, b) => Number(qs.some((x) => titleOf(b).includes(x))) - Number(qs.some((x) => titleOf(a).includes(x))))
    .map(({ hay: _hay, ...h }) => h)
}
