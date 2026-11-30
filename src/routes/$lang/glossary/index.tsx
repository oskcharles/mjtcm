import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Term } from '@/components/term'
import { ElementBadge } from '@/components/element-badge'
import { ELEMENTS, ORGANS, SYMPTOMS, type Element } from '@/content/glossary'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'

const ORDER: Element[] = ['木', '火', '土', '金', '水']

export const Route = createFileRoute('/$lang/glossary/')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/glossary',
      title: lang === 'en' ? 'TCM organs, five elements and symptoms explained | TCM Daily' : '中医脏腑、五行与症状释义 | 中医日日养',
      description: lang === 'en' ? 'Every TCM organ with its five element (Wood, Fire, Earth, Metal, Water) and common symptoms, in plain English and Chinese.' : '每个脏腑及其五行（木火土金水），以及常见症状的中英文通俗解释。',
    })
  },
  component: Glossary,
})

function Glossary() {
  const lang = Route.useParams().lang as Lang
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold">{ui.glossary[lang]}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
        {lang === 'en' ? 'Each organ belongs to one of the five elements. Hover a term for its meaning; click for the full page.' : '每个脏腑都属于五行之一。将鼠标移到术语上查看释义，点击进入详细页面。'}
      </p>
      <h2 className="mt-8 mb-4 text-2xl font-bold">{lang === 'en' ? 'Organs by element' : '脏腑与五行'}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ORDER.map((el) => (
          <Card key={el}>
            <CardHeader>
              <CardTitle className="font-serif text-xl">
                <ElementBadge el={el} className="ml-0 mr-2" />
                {lang === 'en' ? `${ELEMENTS[el].en} (${el})` : `${el}（${ELEMENTS[el].en}）`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {ORGANS.filter((o) => o.element === el).map((o) => (
                  <li key={o.key}><Term k={o.key} lang={lang} /></li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <h2 className="mt-10 mb-4 text-2xl font-bold">{lang === 'en' ? 'Common symptoms' : '常见症状'}</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SYMPTOMS.map((s) => (
          <li key={s.key} className="rounded-lg border p-4">
            <Term k={s.key} lang={lang} />
            <p className="mt-1 text-sm text-muted-foreground">{s.short[lang]}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
