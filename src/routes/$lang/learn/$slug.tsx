import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowRight, BookOpen, CupSoda, Leaf } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RichText } from '@/components/rich-text'
import { Disclaimer } from '@/components/disclaimer'
import { GUIDE_MAP, SERIES, inSeries, nextGuide } from '@/content/guides'
import { HERB_MAP } from '@/content/herbs'
import { getTerm } from '@/content/glossary'
import { bracket, ui, type Lang } from '@/lib/i18n'
import { abs, seo, SITE_URL } from '@/lib/seo'

export const Route = createFileRoute('/$lang/learn/$slug')({
  loader: ({ params }) => {
    const guide = GUIDE_MAP[params.slug]
    if (!guide) throw notFound()
    return { guide }
  },
  head: ({ params, loaderData }) => {
    const lang = params.lang as Lang
    const g = loaderData?.guide
    if (!g) return {}
    const url = abs(lang, `/learn/${g.slug}`)
    const series = SERIES.find((s) => s.key === g.series)!
    const base = seo({
      lang, rest: `/learn/${g.slug}`,
      title: `${g.title[lang]} | ${lang === 'en' ? 'TCM Daily' : '中医日日养'}`,
      description: g.summary[lang],
      jsonLd: [
        {
          '@context': 'https://schema.org', '@type': 'Article', headline: g.title[lang], description: g.summary[lang],
          datePublished: g.date, dateModified: g.date, inLanguage: lang === 'en' ? 'en' : 'zh-Hans', mainEntityOfPage: url,
          isPartOf: { '@type': 'CreativeWorkSeries', name: series.name[lang] },
          publisher: { '@type': 'Organization', name: 'TCM Daily', url: SITE_URL },
          ...(g.reviewedBy ? { reviewedBy: { '@type': 'Person', name: g.reviewedBy } } : {}),
        },
        {
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: ui.learn[lang], item: abs(lang, '/learn') },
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
  const series = SERIES.find((s) => s.key === g.series)!
  const part = inSeries(g.series).findIndex((x) => x.slug === g.slug) + 1
  const tea = HERB_MAP[g.tea]
  const topic = getTerm(g.related)
  const next = nextGuide(g)
  return (
    <article className="mx-auto max-w-3xl py-8">
      <p className="text-sm text-muted-foreground">
        <Link to="/$lang/learn" params={{ lang }} className="hover:underline">{ui.learn[lang]}</Link> · {series.name[lang]} · {lang === 'en' ? `Part ${part}` : `第${part}篇`}
      </p>
      <h1 className="mt-2 text-4xl font-bold leading-tight">{g.title[lang]}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{g.summary[lang]}</p>
      <div className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
        <span>{g.date}</span>
        {g.reviewedBy ? (
          <Badge>{lang === 'en' ? `Reviewed by ${g.reviewedBy}` : `审核：${g.reviewedBy}`}</Badge>
        ) : (
          <Badge variant="outline">{ui.awaitingReview[lang]}</Badge>
        )}
      </div>
      <div className="mt-8"><RichText text={g.body[lang]} lang={lang} /></div>
      <div className="mt-8 rounded-lg bg-primary px-5 py-4 text-lg font-medium text-primary-foreground">{g.action[lang]}</div>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">{lang === 'en' ? 'Next steps' : '下一步'}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {tea && (
            <Link to="/$lang/teas/$slug" params={{ lang, slug: tea.slug }} className="group">
              <Card className="h-full group-hover:border-primary">
                <CardHeader>
                  <CardDescription className="flex items-center gap-1.5"><CupSoda className="size-4" />{lang === 'en' ? 'Try a tea' : '试一杯茶'}</CardDescription>
                  <CardTitle className="font-serif text-lg group-hover:text-primary">{tea.name[lang]}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{tea.prep.amount[lang]} · {tea.prep.steep[lang]}</CardContent>
              </Card>
            </Link>
          )}
          {topic && (
            <Link to="/$lang/glossary/$key" params={{ lang, key: topic.key }} className="group">
              <Card className="h-full group-hover:border-primary">
                <CardHeader>
                  <CardDescription className="flex items-center gap-1.5"><Leaf className="size-4" />{lang === 'en' ? 'Related topic' : '相关主题'}</CardDescription>
                  <CardTitle className="font-serif text-lg group-hover:text-primary">{bracket(topic.name, lang)}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{topic.short[lang]}</CardContent>
              </Card>
            </Link>
          )}
          {next ? (
            <Link to="/$lang/learn/$slug" params={{ lang, slug: next.slug }} className="group">
              <Card className="h-full group-hover:border-primary">
                <CardHeader>
                  <CardDescription className="flex items-center gap-1.5"><BookOpen className="size-4" />{next.series === g.series ? (lang === 'en' ? 'Next in series' : '本系列下一篇') : (lang === 'en' ? 'Next series' : '下一个系列')}</CardDescription>
                  <CardTitle className="font-serif text-lg group-hover:text-primary">{next.title[lang]}</CardTitle>
                </CardHeader>
                <CardContent className="inline-flex items-center gap-1 text-sm text-primary">{lang === 'en' ? 'Read' : '阅读'} <ArrowRight className="size-4" /></CardContent>
              </Card>
            </Link>
          ) : (
            <Link to="/$lang/quiz" params={{ lang }} className="group">
              <Card className="h-full group-hover:border-primary">
                <CardHeader>
                  <CardDescription className="flex items-center gap-1.5"><BookOpen className="size-4" />{lang === 'en' ? 'Keep going' : '继续'}</CardDescription>
                  <CardTitle className="font-serif text-lg group-hover:text-primary">{ui.quiz[lang]}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          )}
        </div>
      </section>

      <div className="mt-10"><Disclaimer lang={lang} /></div>
    </article>
  )
}
