import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { Term } from '@/components/term'
import { SOLAR_TERMS, termFor } from '@/content/seasons'
import { HERB_MAP } from '@/content/herbs'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/$lang/seasons')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/seasons',
      title: lang === 'en' ? '24 solar terms: what to eat and drink each season | TCM Daily' : '二十四节气养生：每个节气吃什么喝什么 | 中医日日养',
      description: lang === 'en' ? 'All 24 Chinese solar terms with the organ to focus on, a tea and a seasonal food for each.' : '二十四节气逐一介绍：重点养护的脏腑、推荐茶饮和应季食物。',
    })
  },
  component: Seasons,
})

function Seasons() {
  const lang = Route.useParams().lang as Lang
  const [cur, setCur] = useState<string | null>(null)
  useEffect(() => setCur(termFor(new Date()).slug), [])
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.seasons[lang]}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        {lang === 'en' ? 'About every 15 days the season turns. Dates shift by about a day each year.' : '约每15天一个节气，具体日期每年前后相差约一天。'}
      </p>
      <div className="mt-6 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[640px] text-left">
          <thead className="bg-muted text-sm">
            <tr>
              <th className="px-3 py-2">{lang === 'en' ? 'Term' : '节气'}</th>
              <th className="px-3 py-2">{lang === 'en' ? 'Starts' : '开始'}</th>
              <th className="px-3 py-2">{lang === 'en' ? 'Focus' : '养护'}</th>
              <th className="px-3 py-2">{lang === 'en' ? 'Habit' : '习惯'}</th>
              <th className="px-3 py-2">{lang === 'en' ? 'Tea · food' : '茶 · 食'}</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {SOLAR_TERMS.map((t) => (
              <tr key={t.slug} className={cn('align-top', cur === t.slug && 'bg-accent')}>
                <td className="px-3 py-2 font-serif font-bold whitespace-nowrap">{lang === 'en' ? `${t.name.en} (${t.name.zh})` : `${t.name.zh}（${t.name.en}）`}</td>
                <td className="px-3 py-2 tabular-nums whitespace-nowrap">{lang === 'en' ? `${t.day} ${new Date(2026, t.month - 1, 1).toLocaleString('en', { month: 'short' })}` : `${t.month}月${t.day}日`}</td>
                <td className="px-3 py-2"><Term k={t.organ} lang={lang} /></td>
                <td className="px-3 py-2">{t.tip[lang]}</td>
                <td className="px-3 py-2">
                  <Link to="/$lang/teas/$slug" params={{ lang, slug: t.tea }} className="text-primary underline">{HERB_MAP[t.tea].name[lang]}</Link> · {t.food[lang]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
