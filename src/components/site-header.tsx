import { Link, useRouterState } from '@tanstack/react-router'
import { ui, other, type Lang } from '@/lib/i18n'
import { Button } from '@/components/ui/button'

const NAV = [
  { to: '/$lang/teas', label: ui.teas },
  { to: '/$lang/guides', label: ui.guides },
  { to: '/$lang/glossary', label: ui.glossary },
  { to: '/$lang/clock', label: ui.clock },
  { to: '/$lang/seasons', label: ui.seasons },
] as const

export function SiteHeader({ lang }: { lang: Lang }) {
  const path = useRouterState({ select: (s) => s.location.pathname })
  const switchTo = '/' + other(lang) + path.replace(/^\/(en|zh)/, '')
  return (
    <header className="border-b bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/$lang" params={{ lang }} className="font-serif text-xl font-bold">
          {ui.siteName[lang]}
        </Link>
        <nav className="order-last flex w-full flex-wrap gap-x-4 gap-y-1 text-sm md:order-none md:w-auto md:flex-1">
          <Link to="/$lang" params={{ lang }} activeOptions={{ exact: true }} className="opacity-85 hover:opacity-100 data-[status=active]:font-bold data-[status=active]:opacity-100">
            {ui.today[lang]}
          </Link>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} params={{ lang }} className="opacity-85 hover:opacity-100 data-[status=active]:font-bold data-[status=active]:opacity-100">
              {n.label[lang]}
            </Link>
          ))}
        </nav>
        <Button asChild variant="secondary" size="sm" className="ml-auto">
          <a href={switchTo} hrefLang={other(lang) === 'en' ? 'en' : 'zh-Hans'}>
            {lang === 'en' ? '中文' : 'English'}
          </a>
        </Button>
      </div>
    </header>
  )
}
