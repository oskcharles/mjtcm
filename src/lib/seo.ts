import { htmlLang, type Lang } from './i18n'

/**
 * Public site address, used for canonical and hreflang links.
 * Set VITE_SITE_URL at build time once the domain is chosen.
 */
export const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://mjtcm.ocharles.workers.dev').replace(/\/$/, '')

export const abs = (lang: Lang, rest = '') => `${SITE_URL}/${lang}${rest}`

/** Head tags for one page: title, description, canonical, hreflang pair + x-default, Open Graph, JSON-LD. */
export function seo(opts: { lang: Lang; rest?: string; title: string; description: string; jsonLd?: object | object[] }) {
  const { lang, rest = '', title, description, jsonLd } = opts
  const url = abs(lang, rest)
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: lang === 'en' ? 'en_SG' : 'zh_CN' },
    ],
    links: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hrefLang: 'en', href: abs('en', rest) },
      { rel: 'alternate', hrefLang: htmlLang('zh'), href: abs('zh', rest) },
      { rel: 'alternate', hrefLang: 'x-default', href: abs('en', rest) },
    ],
    scripts: jsonLd
      ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((j) => ({ type: 'application/ld+json', children: JSON.stringify(j) }))
      : [],
  }
}
