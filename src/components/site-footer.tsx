import { Link } from '@tanstack/react-router'
import { ui, type Lang } from '@/lib/i18n'

export function SiteFooter({ lang }: { lang: Lang }) {
  const links = [
    { to: '/$lang/learn', label: ui.learn },
    { to: '/$lang/glossary', label: ui.glossary },
    { to: '/$lang/seasons', label: ui.seasons },
    { to: '/$lang/clock', label: ui.clock },
    { to: '/$lang/about', label: ui.about },
  ] as const
  return (
    <footer className="mt-16 border-t bg-muted pb-16 md:pb-0">
      <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-sm text-muted-foreground">
        <p className="font-serif text-base font-bold text-foreground">{ui.siteName[lang]}</p>
        <p>{ui.tagline[lang]}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          {links.map((l) => (
            <Link key={l.to} to={l.to} params={{ lang }} className="underline">{l.label[lang]}</Link>
          ))}
        </p>
        <p>{ui.disclaimer[lang]}</p>
      </div>
    </footer>
  )
}
