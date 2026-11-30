import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Term } from '@/components/term'
import { Inline } from '@/components/rich-text'
import { Disclaimer } from '@/components/disclaimer'
import { termFor } from '@/content/seasons'
import { periodAt, fmtRange } from '@/content/clock'
import { HERB_MAP } from '@/content/herbs'
import { GUIDES } from '@/content/guides'
import { ui, type Lang } from '@/lib/i18n'
import { seo, SITE_URL } from '@/lib/seo'
import { localParts, partsIn, toDate, type Parts } from '@/lib/time'

export const Route = createFileRoute('/$lang/')({
  loader: () => ({ now: Date.now() }),
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang,
      title: lang === 'en' ? 'TCM Daily: one simple Traditional Chinese Medicine habit a day' : '中医日日养：每天一个简单的中医养生习惯',
      description:
        lang === 'en'
          ? "Today's solar term, organ clock hour, tea and food. Simple daily TCM habits to balance yin and yang, in English and Chinese."
          : '今日节气、当令脏腑、一杯茶和一种食物。简单的日常中医养生习惯，平衡阴阳，中英双语。',
      jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'TCM Daily 中医日日养', url: SITE_URL, inLanguage: ['en', 'zh-Hans'] },
    })
  },
  component: Today,
})

function Today() {
  const lang = Route.useParams().lang as Lang
  const { now } = Route.useLoaderData()
  const [p, setP] = useState<Parts>(() => partsIn(now))
  useEffect(() => {
    setP(localParts())
    const id = setInterval(() => setP(localParts()), 60_000)
    return () => clearInterval(id)
  }, [])

  const term = termFor(toDate(p))
  const period = periodAt(p.hour)
  const tea = HERB_MAP[term.tea]
  const dateLabel = toDate(p).toLocaleDateString(lang === 'en' ? 'en-SG' : 'zh-CN', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="py-8">
      <section className="mb-6">
        <p className="text-muted-foreground">{dateLabel}</p>
        <h1 className="mt-1 text-4xl font-bold md:text-5xl">{lang === 'en' ? 'Your TCM day' : '今日养生'}</h1>
        <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{ui.tagline[lang]}</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-secondary">
          <CardHeader>
            <CardDescription>{lang === 'en' ? 'Solar term' : '节气'}</CardDescription>
            <CardTitle className="font-serif text-2xl">
              <Link to="/$lang/seasons" params={{ lang }} className="text-primary hover:underline">{term.name[lang]}</Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>{term.tip[lang]}</p>
            <p>{lang === 'en' ? 'Focus: ' : '重点养护：'}<Term k={term.organ} lang={lang} /></p>
            <p><Link to="/$lang/seasons" params={{ lang }} className="text-primary underline">{lang === 'en' ? 'All 24 solar terms →' : '全部二十四节气 →'}</Link></p>
          </CardContent>
        </Card>
        <Card className="bg-secondary">
          <CardHeader>
            <CardDescription>
              <Link to="/$lang/clock" params={{ lang }} className="hover:underline">{ui.clock[lang]} · {period.branch} {fmtRange(period)} →</Link>
            </CardDescription>
            <CardTitle className="font-serif text-2xl"><Term k={period.organ} lang={lang} /></CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>{period.tip[lang]}</p>
            <p><Link to="/$lang/clock" params={{ lang }} className="text-primary underline">{lang === 'en' ? 'Full organ clock →' : '完整子午流注 →'}</Link></p>
          </CardContent>
        </Card>
        <Card className="bg-secondary">
          <CardHeader>
            <CardDescription>{lang === 'en' ? "Today's tea" : '今日一茶'}</CardDescription>
            <CardTitle className="font-serif text-2xl">
              <Link to="/$lang/teas/$slug" params={{ lang, slug: tea.slug }} className="text-primary hover:underline">{tea.name[lang]}</Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p>{tea.prep.amount[lang]} · {tea.prep.water[lang]}</p>
            <p>{tea.prep.steep[lang]}</p>
          </CardContent>
        </Card>
        <Card className="bg-secondary">
          <CardHeader>
            <CardDescription>{lang === 'en' ? "Today's food" : '今日食物'}</CardDescription>
            <CardTitle className="font-serif text-2xl">{term.food[lang]}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <Inline text={lang === 'en' ? `In season for the [[${term.organ}]].` : `应季食材，养[[${term.organ}]]。`} lang={lang} />
          </CardContent>
        </Card>
      </section>

      <Link to="/$lang/quiz" params={{ lang }} className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary px-5 py-4 text-primary-foreground hover:opacity-95">
        <span>
          <span className="block font-serif text-xl font-bold">{lang === 'en' ? 'What is your body type?' : '您是什么体质？'}</span>
          <span className="text-sm opacity-90">{lang === 'en' ? '16 questions, two minutes. Get teas that suit you.' : '16道题，两分钟，找到适合您的茶饮。'}</span>
        </span>
        <span className="rounded-md bg-primary-foreground px-4 py-2 text-sm font-medium text-primary">{ui.quiz[lang]} →</span>
      </Link>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold">{lang === 'en' ? 'Latest articles' : '最新文章'}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[...GUIDES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map((g) => (
            <Link key={g.slug} to="/$lang/learn/$slug" params={{ lang, slug: g.slug }} className="group">
              <Card className="h-full transition-colors group-hover:border-primary">
                <CardHeader>
                  <CardTitle className="font-serif text-lg group-hover:text-primary">{g.title[lang]}</CardTitle>
                  <CardDescription>{g.summary[lang]}</CardDescription>
                </CardHeader>
                <CardContent>
                  {!g.reviewedBy && <Badge variant="outline">{ui.awaitingReview[lang]}</Badge>}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-10"><Disclaimer lang={lang} /></div>
    </div>
  )
}
