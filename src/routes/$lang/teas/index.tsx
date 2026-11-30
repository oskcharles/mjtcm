import { Link, createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Term } from '@/components/term'
import { Disclaimer } from '@/components/disclaimer'
import { HERBS, NEEDS, SEASONS, TEMPS, seasonOfMonth, type Need, type Season, type Temp } from '@/content/herbs'
import { SOLAR_TERMS } from '@/content/seasons'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'
import { partsIn } from '@/lib/time'
import { cn } from '@/lib/utils'

type Filters = { need?: Need; temp?: Temp; season?: Season }
const pick = <T extends string>(v: unknown, keys: Record<T, unknown>) => (typeof v === 'string' && v in keys ? (v as T) : undefined)

export const Route = createFileRoute('/$lang/teas/')({
  validateSearch: (s: Record<string, unknown>): Filters => ({ need: pick(s.need, NEEDS), temp: pick(s.temp, TEMPS), season: pick(s.season, SEASONS) }),
  loader: () => ({ now: Date.now() }),
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/teas',
      title: lang === 'en' ? 'TCM teas and food: how to take each herb | TCM Daily' : '养生茶饮与食疗：每种药材怎么吃 | 中医日日养',
      description: lang === 'en' ? 'Find a tea by need, warming or cooling nature and season. Amount, water, steep time and who should avoid each.' : '按需求、寒热属性和季节查找茶饮。写明用量、水温、冲泡时间和禁忌人群。',
    })
  },
  component: Teas,
})

function Chip({ active, children, search }: { active: boolean; children: React.ReactNode; search: (prev: Filters) => Filters }) {
  return (
    <Link
      from="/$lang/teas/"
      search={search}
      replace
      resetScroll={false}
      className={cn('rounded-full border px-3 py-1.5 text-sm transition-colors', active ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary')}
    >
      {children}
    </Link>
  )
}

function Teas() {
  const lang = Route.useParams().lang as Lang
  const f = Route.useSearch()
  const { now } = Route.useLoaderData()
  const list = HERBS.filter((h) => (!f.need || h.needs.includes(f.need)) && (!f.temp || h.temp === f.temp) && (!f.season || h.seasons.includes(f.season)))
  const season = f.season ?? seasonOfMonth(partsIn(now).month)
  const foods = SOLAR_TERMS.filter((t) => seasonOfMonth(t.month) === season)
  const any = f.need || f.temp || f.season

  const row = <K extends keyof Filters>(key: K, label: string, opts: Record<string, { en: string; zh: string }>) => (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-full shrink-0 text-sm text-muted-foreground sm:w-24">{label}</span>
      {Object.entries(opts).map(([k, v]) => (
        <Chip key={k} active={f[key] === k} search={(p) => ({ ...p, [key]: p[key] === k ? undefined : k })}>{v[lang]}</Chip>
      ))}
    </div>
  )

  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.teas[lang]}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        {lang === 'en' ? 'One herb, a cup of hot water, a few minutes. Pick what you need.' : '一种药材、一杯热水、几分钟。按需要挑选。'}
      </p>

      <div className="mt-6 space-y-3 rounded-xl border p-4">
        {row('need', lang === 'en' ? 'I need' : '我需要', NEEDS)}
        {row('temp', lang === 'en' ? 'Nature' : '寒热', TEMPS)}
        {row('season', lang === 'en' ? 'Season' : '季节', SEASONS)}
        {any && (
          <Link from="/$lang/teas/" search={{}} replace resetScroll={false} className="inline-block text-sm text-primary underline">
            {lang === 'en' ? 'Clear filters' : '清除筛选'}
          </Link>
        )}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">{lang === 'en' ? `${list.length} of ${HERBS.length} teas` : `共${HERBS.length}种，显示${list.length}种`}</p>
      {list.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed p-6 text-muted-foreground">{lang === 'en' ? 'No tea matches all of these. Remove a filter.' : '没有同时符合这些条件的茶，请减少筛选条件。'}</p>
      ) : (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((h) => (
            <Card key={h.slug} className="h-full">
              <CardHeader>
                <CardTitle className="font-serif text-xl">
                  <Link to="/$lang/teas/$slug" params={{ lang, slug: h.slug }} className="hover:text-primary">
                    {lang === 'en' ? `${h.name.en} (${h.name.zh})` : `${h.name.zh}（${h.name.en}）`}
                  </Link>
                </CardTitle>
                <CardDescription className="flex flex-wrap gap-1.5">
                  <Badge variant={h.temp === 'warming' ? 'destructive' : h.temp === 'cooling' ? 'default' : 'secondary'}>{TEMPS[h.temp][lang]}</Badge>
                  {h.needs.map((n) => <Badge key={n} variant="outline">{NEEDS[n][lang]}</Badge>)}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="flex flex-wrap gap-x-2">{h.organs.map((o) => <Term key={o} k={o} lang={lang} />)}</p>
                <p className="text-muted-foreground">{h.prep.amount[lang]} · {h.prep.steep[lang]}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{lang === 'en' ? `Food in season: ${SEASONS[season].en}` : `应季食物：${SEASONS[season].zh}季`}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((t) => (
            <li key={t.slug} className="rounded-lg border p-4">
              <p className="font-serif text-lg font-bold">{t.food[lang]}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.name[lang]} · <Term k={t.organ} lang={lang} /></p>
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-10"><Disclaimer lang={lang} /></div>
    </div>
  )
}
