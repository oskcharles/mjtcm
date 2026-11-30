import { createFileRoute } from '@tanstack/react-router'
import { HERBS } from '@/content/herbs'
import { GUIDES } from '@/content/guides'
import { TERMS } from '@/content/glossary'
import { abs } from '@/lib/seo'

/** One sitemap covering both languages, each URL listing its hreflang pair. Unreviewed guides are left out. */
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const rests = [
          '', '/learn', '/teas', '/quiz', '/glossary', '/clock', '/seasons', '/about',
          ...HERBS.map((h) => `/teas/${h.slug}`),
          ...GUIDES.filter((g) => g.reviewedBy).map((g) => `/learn/${g.slug}`),
          ...TERMS.map((t) => `/glossary/${t.key}`),
        ]
        const urls = rests.flatMap((r) =>
          (['en', 'zh'] as const).map(
            (l) => `<url><loc>${abs(l, r)}</loc><xhtml:link rel="alternate" hreflang="en" href="${abs('en', r)}"/><xhtml:link rel="alternate" hreflang="zh-Hans" href="${abs('zh', r)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs('en', r)}"/></url>`,
          ),
        )
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>`
        return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
      },
    },
  },
})
