import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FiveElementWheel } from '@/components/five-element-wheel'
import { GUIDE_MAP, SERIES, START_HERE, inSeries } from '@/content/guides'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/$lang/learn/')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/learn',
      title: lang === 'en' ? 'Learn Traditional Chinese Medicine, step by step | TCM Daily' : '一步步学中医 | 中医日日养',
      description: lang === 'en' ? 'Five short series: foundations, the five elements and organs, why we get sick, diagnosis, and daily practice.' : '五个系列：基础入门、五行与脏腑、病从何来、中医诊断、日常养生。',
    })
  },
  component: Learn,
})

function Learn() {
  const lang = Route.useParams().lang as Lang
  const start = GUIDE_MAP[START_HERE]
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.learn[lang]}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        {lang === 'en' ? 'Five short series, read in order. TCM works before and alongside medicine, never instead of it.' : '五个系列，按顺序阅读。中医重在预防，与现代医学并行，绝不代替医生。'}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <Link to="/$lang/learn/$slug" params={{ lang, slug: start.slug }} className="group block rounded-xl bg-primary p-6 text-primary-foreground">
          <p className="text-sm opacity-80">{lang === 'en' ? 'New to TCM? Start here' : '刚接触中医？从这里开始'}</p>
          <p className="mt-2 font-serif text-3xl font-bold">{start.title[lang]}</p>
          <p className="mt-2 opacity-90">{start.summary[lang]}</p>
          <p className="mt-4 inline-flex items-center gap-1 font-medium group-hover:underline">{lang === 'en' ? 'Read' : '阅读'} <ArrowRight className="size-4" /></p>
        </Link>
        <FiveElementWheel lang={lang} />
      </div>

      <div className="mt-10 space-y-10">
        {SERIES.map((s, si) => {
          const list = inSeries(s.key)
          return (
            <section key={s.key}>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-serif text-2xl font-bold text-primary">{si + 1}</span>
                <h2 className="text-2xl font-bold">{s.name[lang]}</h2>
                <p className="text-muted-foreground">{s.blurb[lang]}</p>
              </div>
              {list.length === 0 ? (
                <p className="mt-3 rounded-lg border border-dashed p-4 text-muted-foreground">{lang === 'en' ? 'Coming soon.' : '即将推出。'}</p>
              ) : (
                <ol className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((g, i) => (
                    <li key={g.slug}>
                      <Link to="/$lang/learn/$slug" params={{ lang, slug: g.slug }} className="group block h-full">
                        <Card className="h-full transition-colors group-hover:border-primary">
                          <CardHeader>
                            <CardDescription>{lang === 'en' ? `Part ${i + 1}` : `第${i + 1}篇`}</CardDescription>
                            <CardTitle className="font-serif text-lg group-hover:text-primary">{g.title[lang]}</CardTitle>
                            <CardDescription>{g.summary[lang]}</CardDescription>
                          </CardHeader>
                          {!g.reviewedBy && <CardContent><Badge variant="outline">{ui.awaitingReview[lang]}</Badge></CardContent>}
                        </Card>
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
              {s.key === 'elements' && (
                <p className="mt-3">
                  <Link to="/$lang/glossary" params={{ lang }} className="inline-flex items-center gap-1 text-primary underline">
                    {lang === 'en' ? 'All organs and symptoms, A to Z' : '全部脏腑与症状词条'} <ArrowRight className="size-4" />
                  </Link>
                </p>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
