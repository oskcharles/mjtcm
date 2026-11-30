import { ui, type Lang } from '@/lib/i18n'

export function Disclaimer({ lang }: { lang: Lang }) {
  return (
    <p className="rounded-lg border-l-4 border-cinnabar bg-muted px-4 py-3 text-sm text-muted-foreground">{ui.disclaimer[lang]}</p>
  )
}
