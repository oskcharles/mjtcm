import { Fragment } from 'react'
import { Term } from '@/components/term'
import type { Lang } from '@/lib/i18n'

/** Inline text with [[term-key]] tokens. */
export function Inline({ text, lang }: { text: string; lang: Lang }) {
  // **bold** first, then [[term]] tokens inside each piece
  const bold = text.split(/\*\*(.+?)\*\*/g)
  const terms = (t: string, base: string) =>
    t.split(/\[\[([a-z-]+)\]\]/g).map((p, i) => (i % 2 ? <Term key={base + i} k={p} lang={lang} /> : <Fragment key={base + i}>{p}</Fragment>))
  return <>{bold.map((b, i) => (i % 2 ? <strong key={i}>{terms(b, `b${i}-`)}</strong> : <Fragment key={i}>{terms(b, `t${i}-`)}</Fragment>))}</>
}

/** Block text: paragraphs, "## " headings, "- " lists. */
export function RichText({ text, lang }: { text: string; lang: Lang }) {
  const blocks = text.trim().split(/\n\s*\n/)
  return (
    <div className="space-y-4 text-[17px] leading-relaxed">
      {blocks.map((b, i) => {
        if (b.startsWith('## ')) return <h2 key={i} className="pt-2 text-2xl font-bold">{b.slice(3)}</h2>
        const lines = b.split('\n')
        if (lines.every((l) => l.trim().startsWith('- ')))
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-6">
              {lines.map((l, j) => (
                <li key={j}><Inline text={l.trim().slice(2)} lang={lang} /></li>
              ))}
            </ul>
          )
        return <p key={i}><Inline text={b} lang={lang} /></p>
      })}
    </div>
  )
}
