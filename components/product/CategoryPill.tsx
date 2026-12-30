import { PRODUCT_CATEGORIES } from '@/lib/constants'
import type { ProductCategoryId } from '@/lib/types'

interface Props {
  category: ProductCategoryId
  categories?: ProductCategoryId[]
  className?: string
}

export default function CategoryPill({ category, categories, className }: Props) {
  const ids = Array.from(new Set([category, ...(categories || [])]))
  const cats = ids
    .map((id) => PRODUCT_CATEGORIES.find((c) => c.id === id))
    .filter(Boolean) as (typeof PRODUCT_CATEGORIES)[number][]
  if (!cats.length) return null
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {cats.map((cat) => (
        <span
          key={cat.id}
          className={[
            'inline-flex items-center gap-1.5 rounded-2xl border-2 px-3 py-1 text-xs font-semibold',
            cat.color,
            className || '',
          ].join(' ')}
        >
          <span aria-hidden>{cat.icon}</span>
          <span>{cat.name}</span>
        </span>
      ))}
    </span>
  )
}
