'use client'

import { X, Search } from 'lucide-react'

interface SearchBarProps {
  query: string
  onQueryChange: (query: string) => void
  placeholder?: string
}

export function SearchBar({ query, onQueryChange, placeholder = 'Search tutorials by title, topic, or channel...' }: SearchBarProps) {
  return (
    <div className="relative flex items-center rounded-2xl border border-border bg-card px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-primary/40">
      <Search className="mr-3 h-5 w-5 text-muted-foreground" />
      <input
        type="search"
        value={query}
        onChange={event => onQueryChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
        aria-label="Search tutorials"
      />
      {query && (
        <button
          aria-label="Clear search"
          className="ml-2 rounded-full p-1 text-muted-foreground hover:bg-muted"
          onClick={() => onQueryChange('')}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
