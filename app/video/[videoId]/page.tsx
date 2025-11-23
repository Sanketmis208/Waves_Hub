'use client'

import { useEffect, useMemo, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Eye, MessageCircle, Radio, Share2, Sparkles, Timer, Languages, Layers, ThumbsUp } from 'lucide-react'
import { NotesPanel } from '@/components/notes/notes-panel'
import { VideoCard } from '@/components/video-card'
import type { Video } from '@/types/video'

interface VideoResponse {
  video: Video
  related: Video[]
}

const compactNumber = Intl.NumberFormat('en', { notation: 'compact' })

export default function VideoDetailsPage() {
  const { videoId } = useParams<{ videoId: string }>()
  const router = useRouter()
  const [data, setData] = useState<VideoResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [summaryRefreshing, setSummaryRefreshing] = useState(false)
  const [autoSummaryPending, setAutoSummaryPending] = useState(false)
  const [summaryError, setSummaryError] = useState<string | null>(null)
  const [retryAfter, setRetryAfter] = useState<number | null>(null)

  useEffect(() => {
    if (!videoId) return
    const fetchVideo = async () => {
      setLoading(true)
      const response = await fetch(`/api/videos/${videoId}`)
      if (response.ok) {
        const json = await response.json()
        setData(json)
      }
      setLoading(false)
    }
    fetchVideo()
  }, [videoId])

  const video = data?.video
  
  const refreshSummary = async (opts: { silent?: boolean } = {}) => {
    if (!videoId) return
    if (!opts.silent) {
      setSummaryRefreshing(true)
    }
    
    try {
      console.log('[video] Requesting summary generation for:', videoId)
      
      const response = await fetch(`/api/videos/${videoId}/summaries`, { method: 'POST' })
      
      let json
      try {
        json = await response.json()
      } catch (e) {
        json = {}
      }
      
      console.log('[video] Response status:', response.status)
      console.log('[video] Response data:', json)
      
      // Handle rate limit specifically
      if (response.status === 429) {
        const retryAfterSeconds = parseInt(response.headers.get('Retry-After') || '60')
        setRetryAfter(retryAfterSeconds)
        throw new Error(`Rate limit exceeded. Please wait ${retryAfterSeconds} seconds before trying again.`)
      }
      
      if (!response.ok) {
        // Extract error message safely
        let errorMsg = 'Failed to generate summary'
        
        if (json && typeof json === 'object') {
          if (json.error) {
            errorMsg = json.error
          } else if (json.message) {
            errorMsg = json.message
          } else if (Object.keys(json).length === 0) {
            errorMsg = 'Failed to generate summary (empty response)'
          }
        }
        
        console.error('[video] Summary generation failed:', errorMsg)
        console.error('[video] Full error response:', JSON.stringify(json))
        
        // Check if error message indicates rate limit even without 429 status
        const errorMsgStr = String(errorMsg).toLowerCase()
        if (errorMsgStr.includes('rate limit')) {
          setRetryAfter(60) // Default to 60 seconds
          throw new Error('Rate limit exceeded. Please wait 60 seconds before trying again.')
        }
        
        throw new Error(String(errorMsg))
      }

      console.log('[video] Summary generated successfully')
      
      // Clear any previous errors
      setSummaryError(null)
      setRetryAfter(null)
      
      // Refresh video data to get the updated summary
      const refetch = await fetch(`/api/videos/${videoId}`)
      if (refetch.ok) {
        const updated = await refetch.json()
        setData(updated)
        console.log('[video] Video data refreshed with summary')
      }
      
      return json
    } catch (error: any) {
      console.error('[video] Error in refreshSummary:', error)
      throw error
    } finally {
      if (!opts.silent) {
        setSummaryRefreshing(false)
      }
    }
  }

  const handleManualRefresh = async () => {
    // Check if we're still in retry period
    if (retryAfter && retryAfter > 0) {
      setSummaryError(`Please wait ${retryAfter} more seconds before retrying.`)
      return
    }
    
    try {
      setSummaryError(null)
      setRetryAfter(null)
      await refreshSummary()
    } catch (error: any) {
      setSummaryError(error.message ?? 'Failed to regenerate summary')
    }
  }

  // Countdown timer for retry
  useEffect(() => {
    if (!retryAfter || retryAfter <= 0) return
    
    const interval = setInterval(() => {
      setRetryAfter(prev => {
        if (!prev || prev <= 1) {
          clearInterval(interval)
          return null
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(interval)
  }, [retryAfter])

  useEffect(() => {
    const ensureSummary = async () => {
      // Wait for video data to load
      if (!videoId || !data?.video || loading) return
      
      // Skip if summary already exists
      if (data.video.summary) {
        console.log('[video] Summary already exists')
        return
      }
      
      // Skip if already generating
      if (autoSummaryPending) {
        console.log('[video] Summary generation already in progress')
        return
      }
      
      // Skip if in retry period
      if (retryAfter && retryAfter > 0) {
        console.log('[video] In retry period, skipping auto-generation')
        return
      }
      
      try {
        console.log('[video] Auto-generating summary for video:', videoId)
        setAutoSummaryPending(true)
        setSummaryError(null)
        await refreshSummary({ silent: true })
        console.log('[video] Summary generated successfully')
      } catch (error: any) {
        const errorMsg = error?.message || error?.toString() || 'Unable to generate summary automatically'
        console.error('[video] Auto-summary generation failed:', errorMsg)
        
        // Don't show errors for auto-generation - user can manually retry if needed
        console.warn('[video] Silently failed auto-generation. User can manually trigger if desired.')
      } finally {
        setAutoSummaryPending(false)
      }
    }
    
    // Delay to prevent rapid-fire requests
    const timer = setTimeout(() => {
      ensureSummary()
    }, 2000)
    
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId, data?.video?.videoId, data?.video?.summary, loading])

  const related = data?.related ?? []

  const metrics = useMemo(() => {
    if (!video) return []
    return [
      { label: 'Views', value: compactNumber.format(video.views), icon: <Eye className="h-4 w-4" /> },
      { label: 'Likes', value: compactNumber.format(video.likes), icon: <ThumbsUp className="h-4 w-4" /> },
      { label: 'Comments', value: compactNumber.format(video.comments), icon: <MessageCircle className="h-4 w-4" /> },
      { label: 'Score', value: Math.round(video.score).toString(), icon: <Radio className="h-4 w-4" /> },
    ]
  }, [video])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Loading video details...
      </div>
    )
  }

  if (!video) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background text-center">
        <p className="text-lg text-muted-foreground">We couldn't find that video.</p>
        <button className="rounded-full bg-primary px-6 py-2 text-primary-foreground" onClick={() => router.push('/')}>
          Back to library
        </button>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
        <button
          onClick={() => router.back()}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid gap-10 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-border/60 bg-black">
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube.com/embed/${video.videoId}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* AI Summary Section */}
            {autoSummaryPending && (
              <div className="space-y-2 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
                <Sparkles className="mx-auto h-6 w-6 animate-pulse text-primary" />
                <p className="text-sm font-medium text-primary">Generating AI summary…</p>
              </div>
            )}
            
            {summaryError && (
              <div className="space-y-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 text-sm text-amber-700 dark:text-amber-400">
                <p className="font-semibold">⏱️ {retryAfter ? `Rate Limit Active (${retryAfter}s remaining)` : 'Unable to Generate Summary'}</p>
                <p>{summaryError}</p>
                {retryAfter && retryAfter > 0 ? (
                  <p className="text-xs opacity-80">
                    Automatic retry countdown: {retryAfter} seconds. Or wait and click "Regenerate" below.
                  </p>
                ) : (
                  <button
                    onClick={handleManualRefresh}
                    className="mt-2 rounded-full bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-500/20 dark:text-amber-400"
                    disabled={summaryRefreshing}
                  >
                    {summaryRefreshing ? 'Retrying…' : 'Try Again'}
                  </button>
                )}
              </div>
            )}
            
            {video.summary && (
              <div className="space-y-5 rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background p-6 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/20 p-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">AI Technical Summary</h2>
                      {video.summary.difficulty && (
                        <p className="text-xs text-muted-foreground">
                          Difficulty: <span className="font-semibold capitalize text-foreground">{video.summary.difficulty}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleManualRefresh}
                    className="rounded-full border border-border/60 bg-background px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-50"
                    disabled={summaryRefreshing || (retryAfter !== null && retryAfter > 0)}
                  >
                    {summaryRefreshing ? 'Refreshing…' : retryAfter && retryAfter > 0 ? `Wait ${retryAfter}s` : 'Regenerate'}
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-foreground">Summary</h3>
                    <ol className="space-y-2 text-sm text-muted-foreground">
                      {video.summary.fiveLineSummary.map((line, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                            {idx + 1}
                          </span>
                          <span className="flex-1 leading-relaxed">{line}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {video.summary.keyConcepts && video.summary.keyConcepts.length > 0 && (
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-foreground">Key Concepts</h3>
                      <div className="flex flex-wrap gap-2">
                        {video.summary.keyConcepts.map(concept => (
                          <span
                            key={concept}
                            className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
                          >
                            {concept}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {video.summary.importantTerms && video.summary.importantTerms.length > 0 && (
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-foreground">Important Terms</h3>
                      <div className="flex flex-wrap gap-2">
                        {video.summary.importantTerms.map(term => (
                          <span
                            key={term}
                            className="rounded-lg bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {video.summary.equations && video.summary.equations.length > 0 && (
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-foreground">Equations</h3>
                      <div className="space-y-1 rounded-lg bg-muted/30 p-3 font-mono text-xs">
                        {video.summary.equations.map((eq, idx) => (
                          <div key={idx} className="text-muted-foreground">{eq}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-5 rounded-3xl border border-border/60 bg-card/80 p-6 shadow-lg shadow-black/5">
              <div className="flex flex-wrap items-center gap-4">
                <span className="rounded-full bg-gradient-to-r from-primary to-primary/70 px-4 py-2 text-xs font-semibold text-white">
                  {video.category.title}
                </span>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  Score {Math.round(video.score)} • Published {new Date(video.publishedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h1 className="text-3xl font-bold leading-tight">{video.title}</h1>
                  <p className="text-sm text-muted-foreground">by {video.channelTitle}</p>
                </div>
                <div className="flex gap-3">
                  <button className="rounded-full border border-border/60 px-4 py-2 text-sm text-muted-foreground hover:text-foreground">
                    <Share2 className="mr-2 inline h-4 w-4" />
                    Share
                  </button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{video.description}</p>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {metrics.map(metric => (
                  <div key={metric.label} className="rounded-2xl border border-border/70 bg-background/60 p-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {metric.icon}
                      <span className="text-xs uppercase tracking-wide">{metric.label}</span>
                    </div>
                    <p className="mt-2 text-2xl font-bold">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <NotesPanel resourceType="video" resourceId={video.videoId} heading="Your notes for this tutorial" />
          </div>

          <aside className="space-y-6">
            <div className="space-y-4 rounded-3xl border border-border/60 bg-card/80 p-6">
              <h2 className="text-lg font-semibold">Quick facts</h2>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(video.publishedAt).toLocaleDateString()}
                </p>
                {video.durationBucket && (
                  <p className="flex items-center gap-2">
                    <Timer className="h-4 w-4" />
                    {video.durationBucket} ({Math.round((video.durationSeconds ?? 0) / 60)} min)
                  </p>
                )}
                {video.language && (
                  <p className="flex items-center gap-2">
                    <Languages className="h-4 w-4" />
                    {video.language}
                  </p>
                )}
                {video.contentType && (
                  <p className="flex items-center gap-2 capitalize">
                    <Layers className="h-4 w-4" />
                    {video.contentType}
                  </p>
                )}
                <p>
                  Channel:{' '}
                  <span className="font-semibold text-foreground">
                    {video.channelTitle}
                  </span>
                </p>
                <p>
                  Topic:{' '}
                  <Link href={`/topics/${video.category.slug}`} className="font-semibold text-primary hover:underline">
                    {video.category.title}
                  </Link>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Related videos</h2>
              <div className="space-y-4">
                {related.length === 0 && <p className="text-sm text-muted-foreground">No related videos yet.</p>}
                {related.map(item => (
                  <VideoCard key={item.id} video={item} variant="compact" />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}