'use client'

import { useMemo } from 'react'
import { Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export interface SmartFilterState {
  difficulty: string[]
  duration: string[]
  language: string[]
  contentType: string[]
  tags: string[]
}

interface SmartFilterPanelProps {
  value: SmartFilterState
  onChange: (value: SmartFilterState) => void
}

const difficultyOptions = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'expert', label: 'Expert' },
]

const durationOptions = [
  { value: '<10', label: '< 10 min' },
  { value: '10-30', label: '10-30 min' },
  { value: '30-60', label: '30-60 min' },
  { value: '>60', label: '> 1 hour' },
]

const contentTypeOptions = [
  { value: 'tutorial', label: 'Tutorial' },
  { value: 'lecture', label: 'Lecture' },
  { value: 'simulation', label: 'Simulation' },
  { value: 'exam', label: 'Exam Prep' },
  { value: 'interview', label: 'Interview' },
]

const tagOptions = ['mimo', 'beamforming', 'ofdm', 'iot', 'ble', 'lorawan', 'nb-iot', 'zigbee', 'satellite', 'mmwave']

const languages = ['en', 'es', 'hi', 'zh', 'ja']

export function SmartFilterPanel({ value, onChange }: SmartFilterPanelProps) {
  const activeFilterCount = useMemo(() => {
    return Object.values(value).reduce((acc, arr) => acc + arr.length, 0)
  }, [value])

  const toggle = (category: keyof SmartFilterState, option: string) => {
    const current = new Set(value[category])
    if (current.has(option)) {
      current.delete(option)
    } else {
      current.add(option)
    }
    onChange({
      ...value,
      [category]: Array.from(current),
    })
  }

  const clearAll = () =>
    onChange({
      difficulty: [],
      duration: [],
      language: [],
      contentType: [],
      tags: [],
    })

  return (
    <div className="rounded-3xl border border-border/70 bg-card/60 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <Filter className="h-4 w-4 text-primary" />
          Smart filters
          {activeFilterCount > 0 && (
            <Badge className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={clearAll} className="text-xs text-muted-foreground hover:text-foreground">
          Clear all
        </Button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FilterGroup title="Difficulty" options={difficultyOptions} value={value.difficulty} onToggle={option => toggle('difficulty', option)} />
        <FilterGroup title="Duration" options={durationOptions} value={value.duration} onToggle={option => toggle('duration', option)} />
        <FilterGroup title="Content Type" options={contentTypeOptions} value={value.contentType} onToggle={option => toggle('contentType', option)} />

        <div className="space-y-3 rounded-2xl border border-border/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Language</p>
          <div className="flex flex-wrap gap-2">
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => toggle('language', lang)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-all',
                  value.language.includes(lang)
                    ? 'border-primary bg-primary/10 text-primary shadow-sm'
                    : 'border-border text-muted-foreground hover:border-primary/40',
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-border/60 p-4 md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Concept tags</p>
          <div className="flex flex-wrap gap-2">
            {tagOptions.map(tag => (
              <button
                key={tag}
                onClick={() => toggle('tags', tag)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold capitalize transition-all',
                  value.tags.includes(tag)
                    ? 'border-primary bg-primary text-primary-foreground shadow-md'
                    : 'border-border text-muted-foreground hover:border-primary/40',
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

interface FilterGroupProps {
  title: string
  options: { value: string; label: string }[]
  value: string[]
  onToggle: (value: string) => void
}

function FilterGroup({ title, options, value, onToggle }: FilterGroupProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-border/60 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <button
            key={option.value}
            onClick={() => onToggle(option.value)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-semibold transition-all',
              value.includes(option.value)
                ? 'border-primary bg-primary text-primary-foreground shadow-md'
                : 'border-border text-muted-foreground hover:border-primary/40',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

