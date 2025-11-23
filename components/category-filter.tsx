'use client'

import { TOPIC_DEFINITIONS } from '@/lib/topics'
import { cn } from '@/lib/utils'

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

const TOPIC_FILTERS = [
  {
    slug: 'all',
    title: 'All Topics',
    tagline: 'Every playlist, one feed',
    accent: 'from-slate-400/40 via-slate-500/20 to-transparent',
  },
  ...TOPIC_DEFINITIONS,
]

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {TOPIC_FILTERS.map(category => (
        <button
          key={category.slug}
          onClick={() => onSelect(category.slug)}
          className={cn(
            'relative inline-flex min-w-[160px] items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all',
            selected === category.slug
              ? 'border-primary/50 bg-primary/10 text-foreground shadow-lg shadow-primary/10'
              : 'border-border/60 bg-card/60 text-muted-foreground hover:border-primary/30 hover:text-foreground',
          )}
        >
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Topic</p>
            <p className="font-semibold text-sm">{category.title}</p>
            <p className="text-[11px] text-muted-foreground line-clamp-1">{category.tagline}</p>
          </div>
          <span className={cn('h-10 w-10 rounded-xl bg-gradient-to-br opacity-70', category.accent ?? 'from-primary/40 to-primary/60')} />
        </button>
      ))}
    </div>
  )
}
