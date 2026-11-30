import { Link } from '@tanstack/react-router'
import { ui, type Lang } from '@/lib/i18n'

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="mt-16 border-t bg-muted">
      <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-sm text-muted-foreground">
        <p className="font-serif text-base font-bold text-foreground">{ui.siteName[lang]}</p>
        <p>{ui.tagline[lang]}</p>
        <p>{ui.disclaimer[lang]}</p>
        <p>
          <Link to="/$lang/about" params={{ lang }} className="underline">{ui.about[lang]}</Link>
        </p>
      </div>
    </footer>
  )
}
