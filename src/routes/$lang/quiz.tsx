import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Disclaimer } from '@/components/disclaimer'
import { Term } from '@/components/term'
import { CONSTITUTIONS, CONSTITUTION_MAP, QUESTIONS, scoreQuiz, type ConstitutionKey } from '@/content/constitutions'
import { HERB_MAP } from '@/content/herbs'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/$lang/quiz')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/quiz',
      title: lang === 'en' ? 'TCM body-type quiz: which of the 9 constitutions are you? | TCM Daily' : '中医体质测试：您属于九种体质中的哪一种？| 中医日日养',
      description: lang === 'en' ? '16 quick questions to find your TCM body type, with teas and daily habits that suit it.' : '16道简单问题，了解您的中医体质，以及适合的茶饮和日常习惯。',
    })
  },
  component: Quiz,
})

const ANSWERS = [
  { v: 0, en: 'Rarely', zh: '很少' },
  { v: 1, en: 'Sometimes', zh: '有时' },
  { v: 2, en: 'Often', zh: '经常' },
]

function Quiz() {
  const lang = Route.useParams().lang as Lang
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => QUESTIONS.map(() => undefined))
  const [result, setResult] = useState<ConstitutionKey[] | null>(null)
  const done = answers.filter((a) => a !== undefined).length
  const complete = done === QUESTIONS.length

  if (result) {
    return (
      <div className="mx-auto max-w-3xl py-8">
        <p className="text-muted-foreground">{lang === 'en' ? 'Your body type' : '您的体质'}</p>
        <h1 className="mt-1 text-4xl font-bold">{result.map((k) => CONSTITUTION_MAP[k].name[lang]).join(lang === 'en' ? ' + ' : ' + ')}</h1>
        <div className="mt-6 space-y-4">
          {result.map((k) => {
            const c = CONSTITUTION_MAP[k]
            return (
              <Card key={k}>
                <CardHeader><CardTitle className="font-serif text-2xl">{c.name[lang]}</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <p><strong>{lang === 'en' ? 'Common signs: ' : '常见表现：'}</strong>{c.signs[lang]}</p>
                  <p><strong>{lang === 'en' ? 'Daily care: ' : '日常调养：'}</strong>{c.care[lang]}</p>
                  {c.related && <p>{lang === 'en' ? 'Read about: ' : '延伸阅读：'}<Term k={c.related} lang={lang} /></p>}
                  <div className="flex flex-wrap gap-2">
                    {c.teas.map((t) => (
                      <Button key={t} asChild variant="outline" size="sm">
                        <Link to="/$lang/teas/$slug" params={{ lang, slug: t }}>{HERB_MAP[t].name[lang]}</Link>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => { setResult(null); setAnswers(QUESTIONS.map(() => undefined)) }} variant="secondary">{lang === 'en' ? 'Take it again' : '重新测试'}</Button>
          <Button asChild><Link to="/$lang" params={{ lang }}>{lang === 'en' ? "See today's tips" : '查看今日养生'}</Link></Button>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          {lang === 'en'
            ? 'Most people are a mix of types. This quick check is a starting point, not a diagnosis. A TCM practitioner assesses your constitution properly, including tongue and pulse.'
            : '大多数人是几种体质的混合。本测试仅作参考，不构成诊断。中医师会结合舌诊、脉诊等全面判断体质。'}
        </p>
        <div className="mt-6"><Disclaimer lang={lang} /></div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl py-8">
      <h1 className="text-4xl font-bold">{ui.quiz[lang]}</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        {lang === 'en' ? 'Think about the last three months. 16 questions, about two minutes.' : '回想最近三个月的情况。共16题，约两分钟。'}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {lang === 'en' ? 'The nine types: ' : '九种体质：'}{CONSTITUTIONS.map((c) => c.name[lang]).join(lang === 'en' ? ', ' : '、')}
      </p>
      <ol className="mt-6 space-y-3">
        {QUESTIONS.map((q, i) => (
          <li key={i} className="rounded-lg border p-4">
            <p className="font-medium">{i + 1}. {q.q[lang]}</p>
            <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label={q.q[lang]}>
              {ANSWERS.map((a) => (
                <button
                  key={a.v}
                  type="button"
                  role="radio"
                  aria-checked={answers[i] === a.v}
                  onClick={() => setAnswers((p) => p.map((x, j) => (j === i ? a.v : x)))}
                  className={cn('min-h-11 rounded-md border text-sm transition-colors', answers[i] === a.v ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary')}
                >
                  {a[lang]}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="sticky bottom-16 mt-6 flex items-center gap-4 rounded-lg border bg-background/95 p-3 backdrop-blur md:bottom-4">
        <span className="text-sm text-muted-foreground tabular-nums">{done} / {QUESTIONS.length}</span>
        <Button className="ml-auto" disabled={!complete} onClick={() => { setResult(scoreQuiz(answers as number[])); window.scrollTo({ top: 0 }) }}>
          {lang === 'en' ? 'See my body type' : '查看我的体质'}
        </Button>
      </div>
    </div>
  )
}
