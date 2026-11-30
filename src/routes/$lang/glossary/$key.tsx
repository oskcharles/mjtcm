import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Term } from '@/components/term'
import { ElementBadge } from '@/components/element-badge'
import { Disclaimer } from '@/components/disclaimer'
import { ELEMENTS, SYMPTOMS, getTerm } from '@/content/glossary'
import { HERBS } from '@/content/herbs'
import { GUIDES } from '@/content/guides'
import { bracket, ui, type Lang } from '@/lib/i18n'
import { abs, seo } from '@/lib/seo'

export const Route = createFileRoute('/$lang/glossary/$key')({
  loader: ({ params }) => {
    const term = getTerm(params.key)
    if (!term) throw notFound()
    return { term }
  },
  head: ({ params, loaderData }) => {
    const lang = params.lang as Lang
    const t = loaderData?.term
    if (!t) return {}
    const name = bracket(t.name, lang)
    const what = t.kind === 'organ' ? (lang === 'en' ? `in TCM (${ELEMENTS[t.element].en} ${t.element})` : `中医解释（五行属${t.element}）`) : (lang === 'en' ? 'in TCM: causes and daily care' : '中医解释与日常调理')
    return seo({
      lang, rest: `/glossary/${t.key}`,
      title: `${name} ${what} | ${lang === 'en' ? 'TCM Daily' : '中医日日养'}`,
      description: t.short[lang],
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'DefinedTerm', name, description: t.long[lang], url: abs(lang, `/glossary/${t.key}`),
        inDefinedTermSet: abs(lang, '/glossary'), alternateName: [t.name.en, t.name.zh, ...(t.synonyms ?? [])],
      },
    })
  },
  component: TermPage,
})

function TermPage() {
  const lang = Route.useParams().lang as Lang
  const { term: t } = Route.useLoaderData()
  const herbs = HERBS.filter((h) => h.organs.includes(t.key) || h.helps.en.includes(`[[${t.key}]]`))
  const guides = GUIDES.filter((g) => g.terms.includes(t.key) || g.body.en.includes(`[[${t.key}]]`))
  const symptoms = t.kind === 'organ' ? SYMPTOMS.filter((s) => s.organs.includes(t.key)) : []
  return (
    <article className="mx-auto max-w-3xl py-8">
      <p className="text-sm text-muted-foreground">
        <Link to="/$lang/learn" params={{ lang }} className="hover:underline">{ui.learn[lang]}</Link> ·{' '}
        <Link to="/$lang/glossary" params={{ lang }} className="hover:underline">{ui.glossary[lang]}</Link> · {t.kind === 'organ' ? ui.organ[lang] : ui.symptom[lang]}
      </p>
      <h1 className="mt-2 text-4xl font-bold">
        {bracket(t.name, lang)}
        {t.kind === 'organ' && <ElementBadge el={t.element} />}
      </h1>
      {t.kind === 'organ' ? (
        <p className="mt-2 text-muted-foreground">{ui.element[lang]}: {lang === 'en' ? `${ELEMENTS[t.element].en} (${t.element})` : `${t.element}（${ELEMENTS[t.element].en}）`}</p>
      ) : (
        <p className="mt-2 flex flex-wrap gap-x-3 text-muted-foreground">{ui.organs[lang]}: {t.organs.map((o) => <Term key={o} k={o} lang={lang} />)}</p>
      )}
      <p className="mt-6 text-lg leading-relaxed">{t.long[lang]}</p>
      {t.synonyms && <p className="mt-3 text-sm text-muted-foreground">{lang === 'en' ? 'Also written: ' : '其他写法：'}{t.synonyms.join(' / ')}</p>}

      {symptoms.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-2xl font-bold">{lang === 'en' ? 'Related symptoms' : '相关症状'}</h2>
          <p className="flex flex-wrap gap-x-4 gap-y-2">{symptoms.map((s) => <Term key={s.key} k={s.key} lang={lang} />)}</p>
        </section>
      )}
      {herbs.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-2xl font-bold">{lang === 'en' ? 'Teas that help' : '相关茶饮'}</h2>
          <ul className="flex flex-wrap gap-2">
            {herbs.map((h) => (
              <li key={h.slug}>
                <Link to="/$lang/teas/$slug" params={{ lang, slug: h.slug }} className="inline-block rounded-md border px-3 py-1.5 hover:border-primary hover:text-primary">{h.name[lang]}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {guides.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-2xl font-bold">{ui.guides[lang]}</h2>
          <ul className="list-disc space-y-1 pl-6">
            {guides.map((g) => (
              <li key={g.slug}><Link to="/$lang/learn/$slug" params={{ lang, slug: g.slug }} className="text-primary underline">{g.title[lang]}</Link></li>
            ))}
          </ul>
        </section>
      )}
      <div className="mt-10"><Disclaimer lang={lang} /></div>
    </article>
  )
}
