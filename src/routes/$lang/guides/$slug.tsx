import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { RichText } from '@/components/rich-text'
import { Disclaimer } from '@/components/disclaimer'
import { GUIDE_MAP } from '@/content/guides'
import { ui, type Lang } from '@/lib/i18n'
import { abs, seo, SITE_URL } from '@/lib/seo'

export const Route = createFileRoute('/$lang/guides/$slug')({
  loader: ({ params }) => {
    const guide = GUIDE_MAP[params.slug]
    if (!guide) throw notFound()
    return { guide }
  },
  head: ({ params, loaderData }) => {
    const lang = params.lang as Lang
    const g = loaderData?.guide
    if (!g) return {}
    const url = abs(lang, `/guides/${g.slug}`)
    const base = seo({
      lang, rest: `/guides/${g.slug}`,
      title: `${g.title[lang]} | ${lang === 'en' ? 'TCM Daily' : '中医日日养'}`,
      description: g.summary[lang],
      jsonLd: [
        {
          '@context': 'https://schema.org', '@type': 'Article', headline: g.title[lang], description: g.summary[lang],
          datePublished: g.date, dateModified: g.date, inLanguage: lang === 'en' ? 'en' : 'zh-Hans', mainEntityOfPage: url,
          publisher: { '@type': 'Organization', name: 'TCM Daily', url: SITE_URL },
          ...(g.reviewedBy ? { reviewedBy: { '@type': 'Person', name: g.reviewedBy } } : {}),
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: ui.guides[lang], item: abs(lang, '/guides') },
            { '@type': 'ListItem', position: 2, name: g.title[lang], item: url },
          ],
        },
      ],
    })
    // Guides awaiting practitioner review stay out of Google until signed off.
    if (!g.reviewedBy) base.meta.push({ name: 'robots', content: 'noindex, follow' })
    return base
  },
  component: GuidePage,
})

function GuidePage() {
  const lang = Route.useParams().lang as Lang
  const { guide: g } = Route.useLoaderData()
  return (
    <article className="mx-auto max-w-3xl py-8">
      <p className="text-sm text-muted-foreground">
        <Link to="/$lang/guides" params={{ lang }} className="hover:underline">{ui.guides[lang]}</Link> · {g.date}
      </p>
      <h1 className="mt-2 text-4xl font-bold leading-tight">{g.title[lang]}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{g.summary[lang]}</p>
      <div className="mt-3">
        {g.reviewedBy ? (
          <Badge>{lang === 'en' ? `Reviewed by ${g.reviewedBy}` : `审核：${g.reviewedBy}`}</Badge>
        ) : (
          <Badge variant="outline">{ui.awaitingReview[lang]}</Badge>
        )}
      </div>
      <div className="mt-8"><RichText text={g.body[lang]} lang={lang} /></div>
      <div className="mt-8 rounded-lg bg-primary px-5 py-4 text-lg font-medium text-primary-foreground">{g.action[lang]}</div>
      <div className="mt-8"><Disclaimer lang={lang} /></div>
    </article>
  )
}
