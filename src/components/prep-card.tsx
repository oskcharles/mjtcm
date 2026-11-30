import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Herb } from '@/content/herbs'
import type { Lang } from '@/lib/i18n'
import { Inline } from '@/components/rich-text'

const LABELS = {
  amount: { en: 'Amount', zh: '用量' },
  water: { en: 'Water', zh: '水温' },
  steep: { en: 'Steep', zh: '冲泡' },
  perDay: { en: 'Per day', zh: '每日' },
  bestTime: { en: 'Best time', zh: '最佳时间' },
  duration: { en: 'How long', zh: '饮用周期' },
} as const

/** The "how to take it" card shown on every herb. */
export function PrepCard({ herb, lang }: { herb: Herb; lang: Lang }) {
  return (
    <Card className="border-primary/30">
      <CardHeader>
        <CardTitle className="font-serif text-xl">{lang === 'en' ? 'How to take it' : '怎么吃'}</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-5 gap-y-2.5">
          {(Object.keys(LABELS) as (keyof typeof LABELS)[]).map((k) => (
            <div key={k} className="contents">
              <dt className="text-muted-foreground">{LABELS[k][lang]}</dt>
              <dd className="font-medium">{herb.prep[k][lang]}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 rounded-md bg-cinnabar/10 px-3 py-2 text-sm">
          <span className="font-bold text-cinnabar">{lang === 'en' ? 'Avoid if: ' : '禁忌：'}</span>
          <Inline text={herb.avoid[lang]} lang={lang} />
        </div>
      </CardContent>
    </Card>
  )
}
