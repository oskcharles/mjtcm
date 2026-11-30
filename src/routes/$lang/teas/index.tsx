import { Link, createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Term } from '@/components/term'
import { Disclaimer } from '@/components/disclaimer'
import { HERBS } from '@/content/herbs'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/$lang/teas/')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/teas',
      title: lang === 'en' ? 'Daily TCM teas: how to steep each herb | TCM Daily' : '每日养生茶：每种药材怎么泡 | 中医日日养',
      description: lang === 'en' ? 'Goji, chrysanthemum, astragalus, red dates and more: amount, water, steep time and who should avoid each.' : '枸杞、菊花、黄芪、红枣等：用量、水温、冲泡时间和禁忌人群。',
    })
  },
  component: Teas,
})

function Teas() {
  const lang = Route.useParams().lang as Lang
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.teas[lang]}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        {lang === 'en' ? 'One herb, a cup of hot water, a few minutes. Each card shows exactly how to take it.' : '一种药材、一杯热水、几分钟。每张卡都写明怎么喝。'}
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HERBS.map((h) => (
          <Card key={h.slug} className="h-full">
            <CardHeader>
              <CardTitle className="font-serif text-xl">
                <Link to="/$lang/teas/$slug" params={{ lang, slug: h.slug }} className="hover:text-primary">
                  {lang === 'en' ? `${h.name.en} (${h.name.zh})` : `${h.name.zh}（${h.name.en}）`}
                </Link>
              </CardTitle>
              <CardDescription>{h.nature[lang]} · {h.taste[lang]}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="flex flex-wrap gap-x-2">{h.organs.map((o) => <Term key={o} k={o} lang={lang} />)}</p>
              <p className="text-muted-foreground">{h.prep.amount[lang]} · {h.prep.steep[lang]}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-10"><Disclaimer lang={lang} /></div>
    </div>
  )
}
