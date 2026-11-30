import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Term } from '@/components/term'
import { CLOCK, fmtRange, periodAt } from '@/content/clock'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/$lang/clock')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/clock',
      title: lang === 'en' ? 'TCM organ clock: what each 2-hour window means | TCM Daily' : '子午流注：十二时辰与脏腑养生 | 中医日日养',
      description: lang === 'en' ? 'The 24-hour TCM organ clock. Which organ peaks when, and one simple habit for each 2-hour window.' : '中医十二时辰脏腑经络当令表，每个时辰一个简单养生习惯。',
    })
  },
  component: Clock,
})

function Clock() {
  const lang = Route.useParams().lang as Lang
  const [hour, setHour] = useState<number | null>(null)
  useEffect(() => setHour(new Date().getHours()), [])
  const cur = hour === null ? null : periodAt(hour)
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.clock[lang]}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        {lang === 'en' ? 'TCM divides the day into 12 two-hour windows. Each is when one organ\'s energy peaks.' : '中医把一天分为十二时辰，每个时辰对应一个脏腑经络当令。'}
      </p>
      <ol className="mt-6 divide-y rounded-xl border">
        {CLOCK.map((p) => (
          <li key={p.branch} className={cn('grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 px-4 py-3 sm:grid-cols-[3.5rem_9rem_14rem_minmax(0,1fr)] sm:items-center', cur?.branch === p.branch && 'bg-accent')}>
            <span className="row-span-3 font-serif text-3xl font-bold text-primary sm:row-span-1">{p.branch}</span>
            <span className="tabular-nums text-muted-foreground">{fmtRange(p)}{cur?.branch === p.branch && <span className="ml-2 font-bold text-cinnabar">{lang === 'en' ? 'now' : '当前'}</span>}</span>
            <span><Term k={p.organ} lang={lang} /></span>
            <span>{p.tip[lang]}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
