'use client'

import { useEffect, useState } from 'react'
import { ChevronRight, CheckCircle, Circle } from 'lucide-react'
import Link from 'next/link'
import type { Video } from '@/types/video'
import type { PathwayWithVideos } from '@/lib/pathways'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { usePathwayProgress, ProgressStatus } from '@/hooks/use-pathway-progress'
import { cn } from '@/lib/utils'

interface PathwayApiResponse {
  pathways: PathwayWithVideos[]
}

export function PathwaysPanel() {
  const [pathways, setPathways] = useState<PathwayWithVideos[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { progress, stats, updateProgress } = usePathwayProgress()

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/pathways')
        if (!response.ok) throw new Error('Unable to load pathways')
        const data: PathwayApiResponse = await response.json()
        setPathways(data.pathways ?? [])
      } catch (err: any) {
        setError(err.message ?? 'Failed to fetch pathways')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="rounded-3xl border border-border/60 bg-card/60 p-6 text-sm text-muted-foreground">
        Loading personalized pathways…
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-destructive/40 bg-destructive/5 p-6 text-sm text-destructive">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {pathways.map(pathway => (
        <article
          key={pathway.slug}
          className="rounded-3xl border border-border/60 bg-gradient-to-br from-background to-background/40 p-6 shadow-sm"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Badge className={cn('border-0 text-xs font-semibold text-white', pathway.theme.accent)}>{pathway.title}</Badge>
              <p className="mt-2 text-sm text-muted-foreground">{pathway.description}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Progress</p>
              <p className="text-2xl font-bold">{stats[pathway.slug] ?? 0}%</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {pathway.steps.map(step => (
              <div key={step.id} className="rounded-2xl border border-border/60 bg-card/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{step.title}</p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                  {step.difficulty && (
                    <Badge variant="outline" className="capitalize">
                      {step.difficulty}
                    </Badge>
                  )}
                </div>

                <div className="mt-4 space-y-3">
                  {step.videos.length === 0 && (
                    <p className="text-xs text-muted-foreground">No videos matched yet. Refresh or adjust filters.</p>
                  )}
                  {step.videos.map(video => {
                    const status = progress[pathway.slug]?.[video.videoId] ?? 'not-started'
                    return (
                      <div
                        key={video.id}
                        className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-background/60 p-3 text-sm md:flex-row md:items-center md:justify-between"
                      >
                        <div>
                          <p className="font-semibold">{video.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {video.summary?.fiveLineSummary?.[0] ?? video.description.slice(0, 140)}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {video.summary?.keyConcepts?.slice(0, 3).map(concept => (
                              <Badge key={concept} variant="outline" className="text-[11px] uppercase tracking-wide">
                                {concept}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <ProgressPill status={status} />
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => updateProgress(pathway.slug, video.videoId, cycleStatus(status))}
                            className="text-xs"
                          >
                            Mark {nextStatusLabel(status)}
                          </Button>
                          <Link
                            href={`/video/${video.videoId}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary"
                          >
                            Watch
                            <ChevronRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

function ProgressPill({ status }: { status: ProgressStatus }) {
  const map: Record<ProgressStatus, { icon: React.ReactNode; label: string; classes: string }> = {
    'not-started': { icon: <Circle className="h-3 w-3" />, label: 'Not started', classes: 'text-muted-foreground border-border' },
    'in-progress': { icon: <Circle className="h-3 w-3 animate-pulse text-amber-500" />, label: 'In progress', classes: 'text-amber-600 border-amber-200 bg-amber-50' },
    completed: { icon: <CheckCircle className="h-3 w-3 text-emerald-500" />, label: 'Completed', classes: 'text-emerald-600 border-emerald-200 bg-emerald-50' },
  }
  const option = map[status]
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold', option.classes)}>
      {option.icon}
      {option.label}
    </span>
  )
}

function cycleStatus(status: ProgressStatus): ProgressStatus {
  if (status === 'not-started') return 'in-progress'
  if (status === 'in-progress') return 'completed'
  return 'not-started'
}

function nextStatusLabel(status: ProgressStatus) {
  if (status === 'not-started') return 'In progress'
  if (status === 'in-progress') return 'Complete'
  return 'Reset'
}

