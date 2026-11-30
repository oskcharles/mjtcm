import { Outlet, createFileRoute, notFound } from '@tanstack/react-router'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { isLang, type Lang } from '@/lib/i18n'

export const Route = createFileRoute('/$lang')({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
  },
  component: LangLayout,
})

function LangLayout() {
  const lang = Route.useParams().lang as Lang
  return (
    <>
      <SiteHeader lang={lang} />
      <main className="mx-auto max-w-6xl px-4">
        <Outlet />
      </main>
      <SiteFooter lang={lang} />
    </>
  )
}
