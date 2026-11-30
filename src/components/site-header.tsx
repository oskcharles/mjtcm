import { Link, useRouterState } from '@tanstack/react-router'
import { BookOpen, ClipboardList, Leaf, Search, Sun } from 'lucide-react'
import { ui, other, type Lang } from '@/lib/i18n'
import { Button } from '@/components/ui/button'

/** Launch navigation: Today, Learn, Teas & Food, Body-type quiz, Search. */
const NAV = [
  { to: '/$lang', label: ui.today, short: ui.today, icon: Sun, exact: true },
  { to: '/$lang/learn', label: ui.learn, short: ui.learn, icon: BookOpen, exact: false },
  { to: '/$lang/teas', label: ui.teas, short: ui.teas, icon: Leaf, exact: false },
  { to: '/$lang/quiz', label: ui.quiz, short: ui.quizShort, icon: ClipboardList, exact: false },
  { to: '/$lang/search', label: ui.search, short: ui.search, icon: Search, exact: false },
] as const

const linkCls = 'opacity-85 hover:opacity-100 data-[status=active]:font-bold data-[status=active]:opacity-100'

export function SiteHeader({ lang }: { lang: Lang }) {
  const path = useRouterState({ select: (s) => s.location.pathname })
  const switchTo = '/' + other(lang) + path.replace(/^\/(en|zh)/, '')
  return (
    <>
      <header className="border-b bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center gap-x-6 px-4 py-3">
          <Link to="/$lang" params={{ lang }} className="font-serif text-xl font-bold">{ui.siteName[lang]}</Link>
          <nav className="hidden flex-1 gap-x-5 text-sm md:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} params={{ lang }} activeOptions={{ exact: n.exact }} className={linkCls + ' inline-flex items-center gap-1.5'}>
                {n.to === '/$lang/search' && <n.icon className="size-4" />}
                {n.label[lang]}
              </Link>
            ))}
          </nav>
          <Button asChild variant="secondary" size="sm" className="ml-auto">
            <a href={switchTo} hrefLang={other(lang) === 'en' ? 'en' : 'zh-Hans'}>{lang === 'en' ? '中文' : 'English'}</a>
          </Button>
        </div>
      </header>
      {/* Phone: bottom tab bar */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            params={{ lang }}
            activeOptions={{ exact: n.exact }}
            className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground data-[status=active]:font-bold data-[status=active]:text-primary"
          >
            <n.icon className="size-5" />
            {n.short[lang]}
          </Link>
        ))}
      </nav>
    </>
  )
}
