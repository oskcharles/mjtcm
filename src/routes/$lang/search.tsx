import { useEffect, useState } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { Search as SearchIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { search } from '@/lib/search'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'

const KIND = {
  term: { en: 'Organ / symptom', zh: '脏腑/症状' },
  tea: { en: 'Tea', zh: '茶饮' },
  guide: { en: 'Article', zh: '文章' },
  season: { en: 'Solar term', zh: '节气' },
  type: { en: 'Body type', zh: '体质' },
}
const SUGGEST = { en: ['dampness', 'sleep', 'liver', 'goji', '湿气'], zh: ['湿气', '失眠', '肝', '枸杞', 'damp'] }

export const Route = createFileRoute('/$lang/search')({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s.q === 'string' ? s.q : '' }),
  head: ({ params }) => {
    const base = seo({ lang: params.lang as Lang, rest: '/search', title: params.lang === 'en' ? 'Search | TCM Daily' : '搜索 | 中医日日养', description: '' })
    base.meta.push({ name: 'robots', content: 'noindex, follow' })
    return base
  },
  component: SearchPage,
})

function SearchPage() {
  const lang = Route.useParams().lang as Lang
  const { q } = Route.useSearch()
  const nav = useNavigate({ from: '/$lang/search' })
  const [text, setText] = useState(q)
  useEffect(() => setText(q), [q])
  const hits = search(q, lang)
  const go = (v: string) => nav({ search: { q: v }, replace: true })

  return (
    <div className="mx-auto max-w-3xl py-8">
      <h1 className="text-4xl font-bold">{ui.search[lang]}</h1>
      <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); go(text) }}>
        <label className="relative flex-1">
          <span className="sr-only">{ui.search[lang]}</span>
          <SearchIcon className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            id="q"
            type="search"
            value={text}
            onChange={(e) => { setText(e.target.value); go(e.target.value) }}
            placeholder={lang === 'en' ? 'Try "dampness", "sleep" or 湿气' : '试试"湿气"、"失眠"或 damp'}
            className="h-12 w-full rounded-lg border bg-background pl-10 pr-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            autoFocus
          />
        </label>
      </form>
      <p className="mt-2 text-sm text-muted-foreground">{lang === 'en' ? 'Search in English or Chinese. Traditional characters work too.' : '可用中文或英文搜索，繁体字也可以。'}</p>

      {!q ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {SUGGEST[lang].map((s) => (
            <button key={s} type="button" onClick={() => { setText(s); go(s) }} className="rounded-full border px-3 py-1.5 text-sm hover:border-primary">{s}</button>
          ))}
        </div>
      ) : hits.length === 0 ? (
        <p className="mt-6 rounded-lg border border-dashed p-6 text-muted-foreground">{lang === 'en' ? `Nothing found for "${q}".` : `没有找到"${q}"的相关内容。`}</p>
      ) : (
        <>
          <p className="mt-6 text-sm text-muted-foreground">{lang === 'en' ? `${hits.length} results` : `共${hits.length}条结果`}</p>
          <ul className="mt-2 divide-y rounded-xl border">
            {hits.map((h, i) => (
              <li key={i}>
                <Link to={h.to} params={{ lang, ...h.params } as never} className="block px-4 py-3 hover:bg-accent">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-lg font-bold">{lang === 'en' ? `${h.title.en} (${h.title.zh})` : `${h.title.zh}（${h.title.en}）`}</span>
                    <Badge variant="outline">{KIND[h.kind][lang]}</Badge>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{h.text[lang]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
