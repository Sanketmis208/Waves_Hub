'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Sparkles, Flame, Sliders, ChevronDown } from 'lucide-react'
import { Header } from '@/components/header'
import { VideoGrid } from '@/components/video-grid'
import { SearchBar } from '@/components/search-bar'
import { CategoryFilter } from '@/components/category-filter'
import { VideoCard } from '@/components/video-card'
import { VideoSkeleton } from '@/components/video-skeleton'
import { SortMenu } from '@/components/sort-menu'
import type { Video } from '@/types/video'
import type { VideoSort } from '@/lib/video-service'
import { SmartFilterPanel, type SmartFilterState } from '@/components/smart-filter-panel'
import { PathwaysPanel } from '@/components/pathways/pathways-panel'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible'
import { ProfessorSection } from '@/components/professor-section'

// Pagination Configuration
const INITIAL_DISPLAY_LIMIT = 12
const LOAD_MORE_INCREMENT = 12

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([])
  const [displayLimit, setDisplayLimit] = useState(INITIAL_DISPLAY_LIMIT)
  const [weeklyTop, setWeeklyTop] = useState<Video[]>([])
  const [allTimeTop, setAllTimeTop] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sort, setSort] = useState<VideoSort>('relevance')
  const [smartFilters, setSmartFilters] = useState<SmartFilterState>({
    difficulty: [],
    duration: [],
    language: [],
    contentType: [],
    tags: [],
  })

  const fetchVideos = useCallback(
    async (options?: { refresh?: boolean }) => {
      try {
        setLoading(true)
        setError(null)
        // Reset display limit when filters change
        setDisplayLimit(INITIAL_DISPLAY_LIMIT)
        
        const params = new URLSearchParams()
        if (searchQuery) params.set('search', searchQuery)
        if (selectedCategory !== 'all') params.set('topic', selectedCategory)
        if (sort) params.set('sort', sort)
        if (options?.refresh) params.set('refresh', 'true')
        smartFilters.difficulty.forEach(level => params.append('difficulty', level))
        smartFilters.duration.forEach(bucket => params.append('duration', bucket))
        smartFilters.language.forEach(lang => params.append('language', lang))
        smartFilters.contentType.forEach(type => params.append('contentType', type))
        smartFilters.tags.forEach(tag => params.append('tag', tag))
        
        const response = await fetch(`/api/videos?${params.toString()}`)
        if (!response.ok) throw new Error('Failed to load videos')
        const data = await response.json()
        setVideos(data.videos ?? [])
        if (data.meta?.error) {
          setError(data.meta.error)
        }
      } catch (err: any) {
        setError(err.message ?? 'Something went wrong')
      } finally {
        setLoading(false)
      }
    },
    [searchQuery, selectedCategory, sort, smartFilters],
  )

  useEffect(() => {
    fetchVideos()
  }, [fetchVideos])

  useEffect(() => {
    const loadTop = async () => {
      const [weekRes, allRes] = await Promise.all([fetch('/api/top/week'), fetch('/api/top/all')])
      if (weekRes.ok) {
        const data = await weekRes.json()
        setWeeklyTop(data.videos ?? [])
      }
      if (allRes.ok) {
        const data = await allRes.json()
        setAllTimeTop(data.videos ?? [])
      }
    }
    loadTop()
  }, [])

  const displayedVideos = useMemo(() => {
    return videos.slice(0, displayLimit)
  }, [videos, displayLimit])

  const hasMore = displayedVideos.length < videos.length

  const handleLoadMore = () => {
    setDisplayLimit(prev => prev + LOAD_MORE_INCREMENT)
  }

  const emptyStateMessage = useMemo(() => {
    if (!searchQuery && selectedCategory === 'all') {
      return 'No videos yet. Try refreshing the feed.'
    }
    if (searchQuery) {
      return `No matches for "${searchQuery}". Try another keyword or topic.`
    }
    return 'Nothing in this topic yet — try another filter.'
  }, [searchQuery, selectedCategory])

  return (
    <main className="min-h-screen bg-background">
      <Header onRefresh={() => fetchVideos({ refresh: true })} />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10">
        <section className="space-y-6 rounded-3xl border border-border/60 bg-gradient-to-br from-primary/5 via-background to-background px-6 py-10 shadow-lg shadow-primary/5">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-4 w-4" />
                AI-upgraded wireless academy
              </p>
              <h1 className="text-4xl font-bold leading-tight text-balance">
                Modern wireless communication tutorials with AI guidance, pathways, and instant filters.
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                Search across MIMO, 5G, IoT, antenna design, and satellite systems. AI summarizes each video, detects concepts, assigns
                difficulty, and powers guided pathways so you can stay focused on true mastery.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.6fr,0.8fr]">
            <SearchBar query={searchQuery} onQueryChange={setSearchQuery} />
            <SortMenu value={sort} onChange={setSort} />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-muted-foreground">Topics</h2>
            <p className="text-xs text-muted-foreground">Auto-tagged with keyword inference</p>
          </div>
          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
        </section>

        <section>
          <Collapsible defaultOpen={false}>
            <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm">
              <CollapsibleTrigger className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-accent/50 rounded-t-2xl group">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Guided skill pathways</h2>
                </div>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </CollapsibleTrigger>
              
              <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-hidden">
                <div className="border-t border-border/60 px-6 py-4">
                  <PathwaysPanel />
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sliders className="h-4 w-4 text-primary" />
            <h2 className="text-lg font-semibold">Interactive smart filters</h2>
          </div>
          <SmartFilterPanel value={smartFilters} onChange={setSmartFilters} />
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Flame className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Top This Week</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {weeklyTop.map(video => (
              <div key={video.id} className="min-w-[280px] max-w-[320px] flex-1">
                <VideoCard video={video} variant="compact" />
              </div>
            ))}
            {weeklyTop.length === 0 && <p className="text-sm text-muted-foreground">Fetching weekly highlights…</p>}
          </div>
        </section>

        <ProfessorSection />

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              Explore Tutorials
              {!loading && videos.length > 0 && (
                <span className="ml-3 text-base font-normal text-muted-foreground">
                  Showing {displayedVideos.length} of {videos.length}
                </span>
              )}
            </h2>
            {error && <span className="text-sm text-destructive">{error}</span>}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <VideoSkeleton key={idx} />
              ))}
            </div>
          ) : videos.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border/70 bg-card/60 p-10 text-center">
              {error ? (
                <div className="space-y-4">
                  <p className="text-lg font-semibold text-destructive">{error}</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>To fix this:</p>
                    {error.includes('quota exceeded') ? (
                      <ol className="list-decimal list-inside space-y-1 text-left max-w-md mx-auto">
                        <li>Your YouTube API quota has been exceeded for today</li>
                        <li>Wait 24 hours for the quota to reset, or</li>
                        <li>Request a quota increase in <a href="https://console.cloud.google.com/apis/api/youtube.googleapis.com/quotas" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Cloud Console</a></li>
                        <li>Or use a different API key with available quota</li>
                      </ol>
                    ) : error.includes('not enabled') || error.includes('accessNotConfigured') || error.includes('SERVICE_DISABLED') ? (
                      <ol className="list-decimal list-inside space-y-1 text-left max-w-md mx-auto">
                        <li>YouTube Data API v3 is not enabled for your project</li>
                        <li>Go to <a href="https://console.developers.google.com/apis/api/youtube.googleapis.com/overview" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Cloud Console</a></li>
                        <li>Click <strong>"Enable"</strong> to enable YouTube Data API v3</li>
                        <li>Wait 2-3 minutes for it to propagate, then refresh this page</li>
                      </ol>
                    ) : (
                      <ol className="list-decimal list-inside space-y-1 text-left max-w-md mx-auto">
                        <li>Get a YouTube Data API v3 key from <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Cloud Console</a></li>
                        <li>Enable "YouTube Data API v3" in your project</li>
                        <li>Add <code className="bg-muted px-1 py-0.5 rounded">YOUTUBE_API_KEY=your_key_here</code> to <code className="bg-muted px-1 py-0.5 rounded">.env.local</code></li>
                        <li>Restart the development server</li>
                      </ol>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">{emptyStateMessage}</p>
              )}
            </div>
          ) : (
            <>
              <VideoGrid>
                {displayedVideos.map(video => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </VideoGrid>

              {/* Load More Button */}
              {hasMore && (
                <div className="flex justify-center pt-6">
                  <button
                    onClick={handleLoadMore}
                    className="flex items-center gap-2 rounded-full border-2 border-primary bg-background px-6 py-3 font-semibold text-primary transition-all hover:bg-primary hover:text-white"
                  >
                    Load More Videos
                    <ChevronDown className="h-5 w-5" />
                  </button>
                </div>
              )}

              {/* End Message */}
              {!hasMore && videos.length > INITIAL_DISPLAY_LIMIT && (
                <div className="flex justify-center pt-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                    <Sparkles className="h-4 w-4" />
                    You've reached the end! All {videos.length} videos loaded.
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">All-Time Best</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {allTimeTop.slice(0, 6).map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}