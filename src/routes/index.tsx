import { createFileRoute } from '@tanstack/react-router'

/** "/" sends visitors to /zh or /en based on their browser language. */
export const Route = createFileRoute('/')({
  server: {
    handlers: {
      GET: ({ request }) => {
        const al = (request.headers.get('accept-language') || '').toLowerCase()
        const lang = al.startsWith('zh') ? 'zh' : 'en'
        return new Response(null, { status: 302, headers: { Location: `/${lang}`, Vary: 'Accept-Language' } })
      },
    },
  },
})
