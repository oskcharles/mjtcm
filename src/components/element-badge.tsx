import { ELEMENTS, type Element } from '@/content/glossary'
import { cn } from '@/lib/utils'

export function ElementBadge({ el, className }: { el: Element; className?: string }) {
  return (
    <span
      title={`${ELEMENTS[el].en} ${el}`}
      className={cn('ml-1 inline-flex size-[1.35em] items-center justify-center rounded-sm align-[0.1em] text-[0.72em] font-bold leading-none text-white', ELEMENTS[el].cls, className)}
    >
      {el}
    </span>
  )
}
