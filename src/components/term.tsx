import { Link } from '@tanstack/react-router'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { ElementBadge } from '@/components/element-badge'
import { getTerm, type Organ } from '@/content/glossary'
import { bracket, ui, type Lang } from '@/lib/i18n'

/**
 * A glossary term: "Liver (肝) 木" in English, "肝（Liver）木" in Chinese.
 * Organs show their five element. Symptoms show their related organs (each with element) in the popup.
 * Hover shows the definition; click opens the glossary page.
 */
export function Term({ k, lang }: { k: string; lang: Lang }) {
  const t = getTerm(k)
  if (!t) return <span>{k}</span>
  return (
    <HoverCard openDelay={120} closeDelay={80}>
      <HoverCardTrigger asChild>
        <Link
          to="/$lang/glossary/$key"
          params={{ lang, key: t.key }}
          className="font-medium text-primary underline decoration-dotted underline-offset-4 hover:decoration-solid"
        >
          {bracket(t.name, lang)}
          {t.kind === 'organ' && <ElementBadge el={t.element} />}
        </Link>
      </HoverCardTrigger>
      <HoverCardContent className="w-80 text-sm">
        <div className="font-serif text-base font-bold">
          {bracket(t.name, lang)}
          {t.kind === 'organ' && <ElementBadge el={t.element} />}
        </div>
        <div className="mt-0.5 text-muted-foreground">
          {t.kind === 'organ' ? (
            <>
              {ui.organ[lang]} · {ui.element[lang]} {t.element}
            </>
          ) : (
            <>
              {ui.symptom[lang]} · {ui.organs[lang]}:{' '}
              {t.organs.map((o, i) => {
                const org = getTerm(o) as Organ
                return (
                  <span key={o}>
                    {i > 0 && ', '}
                    {bracket(org.name, lang)}
                    <ElementBadge el={org.element} />
                  </span>
                )
              })}
            </>
          )}
        </div>
        <p className="mt-2 leading-relaxed">{t.short[lang]}</p>
        <p className="mt-2 text-primary">{ui.readMore[lang]} →</p>
      </HoverCardContent>
    </HoverCard>
  )
}
