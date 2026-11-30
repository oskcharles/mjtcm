import { Link, createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { GUIDES } from '@/content/guides'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/$lang/guides/')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/guides',
      title: lang === 'en' ? 'TCM wellness guides | TCM Daily' : '中医养生指南 | 中医日日养',
      description: lang === 'en' ? 'Practical TCM guides for everyday problems: dampness, tired eyes, cold hands and more.' : '针对日常问题的实用中医指南：湿气、眼疲劳、手脚冰凉等。',
    })
  },
  component: Guides,
})

function Guides() {
  const lang = Route.useParams().lang as Lang
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.guides[lang]}</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {GUIDES.map((g) => (
          <Link key={g.slug} to="/$lang/guides/$slug" params={{ lang, slug: g.slug }} className="group">
            <Card className="h-full transition-colors group-hover:border-primary">
              <CardHeader>
                <CardTitle className="font-serif text-xl group-hover:text-primary">{g.title[lang]}</CardTitle>
                <CardDescription>{g.summary[lang]}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>{g.date}</span>
                {g.reviewedBy ? <Badge>{lang === 'en' ? 'Practitioner reviewed' : '中医师审核'}</Badge> : <Badge variant="outline">{ui.awaitingReview[lang]}</Badge>}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
