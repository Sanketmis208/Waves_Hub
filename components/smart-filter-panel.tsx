'use client'

import { useState } from 'react'
import { Sliders, ChevronDown, X, Filter } from 'lucide-react'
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
  onChange: (filters: SmartFilterState) => void
}

const FILTERS = {
  difficulty: ['Beginner', 'Intermediate', 'Expert'],
  duration: ['< 10 min', '10-30 min', '30-60 min', '> 1 hour'],
  contentType: ['Tutorial', 'Lecture', 'Simulation', 'Exam Prep', 'Interview'],
  language: ['EN', 'ES', 'HI', 'ZH', 'JA'],
  tags: ['Mimo', 'Beamforming', 'Ofdm', 'Iot', 'Ble', 'Lorawan', 'Nb-Iot', 'Zigbee', 'Satellite', 'Mmwave'],
}

const FILTER_LABELS = {
  difficulty: 'Difficulty',
  duration: 'Duration',
  contentType: 'Content Type',
  language: 'Language',
  tags: 'Concept Tags',
}

export function SmartFilterPanel({ value, onChange }: SmartFilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    difficulty: true,
    duration: false,
    contentType: false,
    language: false,
    tags: false,
  })

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const toggleFilter = (category: keyof SmartFilterState, item: string) => {
    const currentValues = value[category]
    const newValues = currentValues.includes(item)
      ? currentValues.filter(v => v !== item)
      : [...currentValues, item]
    
    onChange({
      ...value,
      [category]: newValues,
    })
  }

  const clearAll = () => {
    onChange({
      difficulty: [],
      duration: [],
      language: [],
      contentType: [],
      tags: [],
    })
  }

  const getTotalActiveFilters = () => {
    return Object.values(value).reduce((acc, arr) => acc + arr.length, 0)
  }

  const activeCount = getTotalActiveFilters()

  return (
    <div className="relative">
      {/* Dropdown Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card px-6 py-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-primary/10 p-2">
            <Sliders className="h-4 w-4 text-primary" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">Smart Filters</span>
              {activeCount > 0 && (
                <Badge variant="secondary" className="rounded-full bg-primary/20 text-primary">
                  {activeCount} active
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {activeCount === 0 ? 'Filter by difficulty, duration, and more' : `${activeCount} filter${activeCount > 1 ? 's' : ''} applied`}
            </p>
          </div>
        </div>
        <ChevronDown
          className={cn(
            'h-5 w-5 text-muted-foreground transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {/* Active Filters Preview (Outside Dropdown) */}
      {activeCount > 0 && !isOpen && (
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(value).map(([category, items]) =>
            items.map(item => (
              <Badge
                key={`${category}-${item}`}
                variant="secondary"
                className="gap-1.5 rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium"
              >
                <span className="text-muted-foreground">{FILTER_LABELS[category as keyof SmartFilterState]}:</span>
                <span className="text-foreground">{item}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFilter(category as keyof SmartFilterState, item)
                  }}
                  className="ml-1 rounded-full hover:bg-destructive/20"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))
          )}
        </div>
      )}

      {/* Dropdown Content */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[600px] overflow-y-auto rounded-2xl border border-border/80 bg-card shadow-xl">
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/60 bg-card/95 px-6 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-primary" />
              <span className="font-semibold text-foreground">Filter Options</span>
              {activeCount > 0 && (
                <Badge variant="secondary" className="rounded-full bg-primary/20 text-primary">
                  {activeCount}
                </Badge>
              )}
            </div>
            {activeCount > 0 && (
              <button
                onClick={clearAll}
                className="text-sm font-medium text-destructive transition-colors hover:text-destructive/80"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Filter Sections */}
          <div className="divide-y divide-border/60">
            {Object.entries(FILTERS).map(([category, items]) => (
              <div key={category} className="px-6 py-4">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(category)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      {FILTER_LABELS[category as keyof SmartFilterState]}
                    </span>
                    {value[category as keyof SmartFilterState].length > 0 && (
                      <Badge variant="secondary" className="rounded-full bg-primary/10 text-primary">
                        {value[category as keyof SmartFilterState].length}
                      </Badge>
                    )}
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-muted-foreground transition-transform duration-200',
                      openSections[category] && 'rotate-180'
                    )}
                  />
                </button>

                {/* Filter Items */}
                {openSections[category] && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map(item => {
                      const isActive = value[category as keyof SmartFilterState].includes(item)
                      return (
                        <button
                          key={item}
                          onClick={() => toggleFilter(category as keyof SmartFilterState, item)}
                          className={cn(
                            'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                            isActive
                              ? 'border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20'
                              : 'border-border/80 bg-muted/50 text-muted-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground'
                          )}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 border-t border-border/60 bg-card/95 px-6 py-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                {activeCount === 0 ? 'No filters applied' : `${activeCount} filter${activeCount > 1 ? 's' : ''} active`}
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}