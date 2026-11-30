import { Link } from '@tanstack/react-router'
import { ELEMENTS, getTerm, type Element } from '@/content/glossary'
import type { Lang } from '@/lib/i18n'

/** Generating cycle order, starting at the top: Fire → Earth → Metal → Water → Wood → Fire. */
const RING: { el: Element; organs: [string, string]; color: string }[] = [
  { el: '火', organs: ['heart', 'small-intestine'], color: 'var(--el-fire)' },
  { el: '土', organs: ['spleen', 'stomach'], color: 'var(--el-earth)' },
  { el: '金', organs: ['lungs', 'large-intestine'], color: 'var(--el-metal)' },
  { el: '水', organs: ['kidneys', 'bladder'], color: 'var(--el-water)' },
  { el: '木', organs: ['liver', 'gallbladder'], color: 'var(--el-wood)' },
]

export function FiveElementWheel({ lang }: { lang: Lang }) {
  const C = 200, R = 128, r = 40
  const pos = RING.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a), a }
  })
  // point on circle edge from p toward q
  const edge = (p: { x: number; y: number }, q: { x: number; y: number }, pad: number) => {
    const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy)
    return { x: p.x + (dx / d) * pad, y: p.y + (dy / d) * pad }
  }
  return (
    <figure className="mx-auto w-full max-w-[400px]">
      <svg viewBox="0 0 400 420" className="h-auto w-full" role="img" aria-label={lang === 'en' ? 'Five-element cycle' : '五行相生相克图'}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="currentColor" />
          </marker>
        </defs>
        {/* controlling cycle (star), dashed */}
        {pos.map((p, i) => {
          const q = pos[(i + 2) % 5]
          const a = edge(p, q, r + 4), b = edge(q, p, r + 8)
          return <line key={'k' + i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 4" markerEnd="url(#arr)" className="text-muted-foreground" />
        })}
        {/* generating cycle (ring) */}
        {pos.map((p, i) => {
          const q = pos[(i + 1) % 5]
          const a = edge(p, q, r + 4), b = edge(q, p, r + 8)
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
          const ox = (mx - C) * 0.18, oy = (my - C) * 0.18
          return <path key={'g' + i} d={`M${a.x},${a.y} Q${mx + ox},${my + oy} ${b.x},${b.y}`} fill="none" stroke="currentColor" strokeWidth={2} markerEnd="url(#arr)" className="text-primary" />
        })}
        {RING.map((n, i) => {
          const p = pos[i]
          const main = getTerm(n.organs[0])!
          const pair = getTerm(n.organs[1])!
          const below = p.y > C - 10
          return (
            <Link key={n.el} to="/$lang/glossary/$key" params={{ lang, key: main.key }}>
              <g className="cursor-pointer">
                <circle cx={p.x} cy={p.y} r={r} fill={n.color} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={26} fontWeight={700} fill="#fff" fontFamily="var(--font-serif)">{n.el}</text>
                <text x={p.x} y={p.y + 22} textAnchor="middle" fontSize={11} fill="#fff">{ELEMENTS[n.el].en}</text>
                <text x={p.x} y={below ? p.y + r + 18 : p.y - r - 10} textAnchor="middle" fontSize={13} fontWeight={600} className="fill-foreground">
                  {lang === 'en' ? `${main.name.en} · ${pair.name.en}` : `${main.name.zh} · ${pair.name.zh}`}
                </text>
              </g>
            </Link>
          )
        })}
      </svg>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        {lang === 'en' ? 'Solid arrows: each element feeds the next. Dashed: each keeps another in check. Tap an element for its organ.' : '实线：五行相生。虚线：五行相克。点击查看对应脏腑。'}
      </figcaption>
    </figure>
  )
}
