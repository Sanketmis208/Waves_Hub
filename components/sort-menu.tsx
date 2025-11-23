'use client'

import { VideoSort } from '@/lib/video-service'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SortMenuProps {
  value: VideoSort
  onChange: (value: VideoSort) => void
}

const SORT_OPTIONS: { label: string; value: VideoSort; helper: string }[] = [
  { label: 'Relevance', value: 'relevance', helper: 'Matches search keywords' },
  { label: 'Top This Week', value: 'top-week', helper: 'Trending in the last 7 days' },
  { label: 'All-Time Best', value: 'all-time', helper: 'Highest scoring videos overall' },
]

export function SortMenu({ value, onChange }: SortMenuProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Sort</p>
        <Select value={value} onValueChange={val => onChange(val as VideoSort)}>
          <SelectTrigger className="w-48 bg-muted/40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="bottom" align="start">
            {SORT_OPTIONS.map(option => (
              <SelectItem key={option.value} value={option.value}>
                <div className="space-y-1">
                  <p className="font-medium">{option.label}</p>
                  <p className="text-xs text-muted-foreground">{option.helper}</p>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

