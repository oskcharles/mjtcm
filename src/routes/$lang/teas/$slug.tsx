import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { PrepCard } from '@/components/prep-card'
import { Inline } from '@/components/rich-text'
import { Term } from '@/components/term'
import { Disclaimer } from '@/components/disclaimer'
import { HERB_MAP } from '@/content/herbs'
import { ui, type Lang } from '@/lib/i18n'
import { abs, seo } from '@/lib/seo'

export const Route = createFileRoute('/$lang/teas/$slug')({
  loader: ({ params }) => {
    const herb = HERB_MAP[params.slug]
    if (!herb) throw notFound()
    return { herb }
  },
  head: ({ params, loaderData }) => {
    const lang = params.lang as Lang
    const h = loaderData?.herb
    if (!h) return {}
    const name = lang === 'en' ? `${h.name.en} (${h.name.zh})` : `${h.name.zh}（${h.name.en}）`
    const strip = (s: string) => s.replace(/\[\[([a-z-]+)\]\]/g, (_, k) => k.replace('-', ' '))
    return seo({
      lang, rest: `/teas/${h.slug}`,
      title: lang === 'en' ? `${name} tea: benefits and how to steep it | TCM Daily` : `${name}茶：功效与冲泡方法 | 中医日日养`,
      description: `${strip(h.helps[lang])} ${h.prep.amount[lang]}, ${h.prep.steep[lang]}.`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: lang === 'en' ? `${h.name.en} tea` : `${h.name.zh}茶`,
        description: strip(h.helps[lang]),
        recipeCategory: lang === 'en' ? 'Herbal tea' : '养生茶',
        recipeIngredient: [`${h.name[lang]} ${h.prep.amount[lang]}`, h.prep.water[lang]],
        recipeInstructions: [{ '@type': 'HowToStep', text: h.prep.steep[lang] }],
        url: abs(lang, `/teas/${h.slug}`),
        inLanguage: lang === 'en' ? 'en' : 'zh-Hans',
      },
    })
  },
  component: HerbPage,
})

function HerbPage() {
  const lang = Route.useParams().lang as Lang
  const { herb: h } = Route.useLoaderData()
  return (
    <article className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div>
        <p className="text-sm text-muted-foreground">
          <Link to="/$lang/teas" params={{ lang }} className="hover:underline">{ui.teas[lang]}</Link>
        </p>
        <h1 className="mt-1 text-4xl font-bold">{lang === 'en' ? `${h.name.en} (${h.name.zh})` : `${h.name.zh}（${h.name.en}）`}</h1>
        <p className="mt-1 text-muted-foreground">{h.pinyin}</p>
        <p className="mt-6 text-lg leading-relaxed"><Inline text={h.helps[lang]} lang={lang} /></p>
        <dl className="mt-6 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-6 gap-y-2">
          <dt className="text-muted-foreground">{lang === 'en' ? 'Nature' : '性'}</dt><dd>{h.nature[lang]}</dd>
          <dt className="text-muted-foreground">{lang === 'en' ? 'Taste' : '味'}</dt><dd>{h.taste[lang]}</dd>
          <dt className="text-muted-foreground">{lang === 'en' ? 'Organs' : '归经'}</dt>
          <dd className="flex flex-wrap gap-x-3">{h.organs.map((o) => <Term key={o} k={o} lang={lang} />)}</dd>
        </dl>
        {h.pairs && (
          <p className="mt-6">
            {lang === 'en' ? 'Pairs well with: ' : '搭配：'}
            {h.pairs.map((s, i) => (
              <span key={s}>
                {i > 0 && ' · '}
                <Link to="/$lang/teas/$slug" params={{ lang, slug: s }} className="text-primary underline">{HERB_MAP[s].name[lang]}</Link>
              </span>
            ))}
          </p>
        )}
        <div className="mt-8"><Disclaimer lang={lang} /></div>
      </div>
      <aside><PrepCard herb={h} lang={lang} /></aside>
    </article>
  )
}
