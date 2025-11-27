'use client'

import { useEffect, useState } from 'react'
import { GraduationCap, ExternalLink } from 'lucide-react'
import { VideoCard } from '@/components/video-card'
import { VideoSkeleton } from '@/components/video-skeleton'
import type { Video } from '@/types/video'

// placeholder image used when YouTube thumbnail isn't available
const FALLBACK_THUMB =
  'https://via.placeholder.com/480x270.png?text=No+Thumbnail'

export function ProfessorSection() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfessorVideos = async () => {
      try {
        const response = await fetch('/api/professor', { cache: 'no-store' })
        if (!response.ok) {
          console.error('Professor API responded with status', response.status)
          setVideos([])
          return
        }

        const data = await response.json()
        const raw = data?.videos ?? []

        // Map the raw professor API output to the same top-level shape your VideoCard expects.
        const mappedVideos: Video[] = (raw as any[]).map((v: any, idx: number) => {
          const videoId =
            v.id ??
            v?.snippet?.resourceId?.videoId ??
            v?.contentDetails?.videoId ??
            `prof-${idx}`

          const title = v.title ?? v?.snippet?.title ?? 'Untitled'
          const channelTitle = v.channelTitle ?? v?.snippet?.channelTitle ?? 'Prof. Nishant Gupta'

          // thumbnail: prefer direct thumbnail field (if we previously set), else snippet thumbs, else fallback
          const thumbnailUrl =
            v.thumbnail ??
            v?.snippet?.thumbnails?.medium?.url ??
            v?.snippet?.thumbnails?.default?.url ??
            v?.snippet?.thumbnails?.high?.url ??
            FALLBACK_THUMB

          // view/like counts may come as strings; normalize to numbers (0 default)
          const viewCountStr =
            v.viewCount ??
            v?.statistics?.viewCount ??
            v?.stats?.viewCount ??
            v?.snippet?.viewCount ??
            '0'
          const likeCountStr =
            v.likeCount ??
            v?.statistics?.likeCount ??
            v?.stats?.likeCount ??
            '0'

          const views = Number(viewCountStr) || 0
          const likes = Number(likeCountStr) || 0

          // durationSeconds if present (optional)
          const durationSeconds =
            v.durationSeconds ??
            (v?.contentDetails && v.contentDetails.duration ? parseISODuration(v.contentDetails.duration) : undefined)

          return {
            // top-level fields expected by VideoCard
            videoId,
            id: videoId, // just in case some components use id
            title,
            channelTitle,
            thumbnailUrl,
            views,
            likes,
            durationSeconds,

            // Also provide snippet & category for compatibility with other code
            snippet: {
              title,
              description: v?.snippet?.description ?? '',
              channelTitle,
              publishedAt: v?.snippet?.publishedAt ?? v.publishedAt ?? '',
              thumbnails: {
                medium: { url: thumbnailUrl },
                default: { url: thumbnailUrl },
              },
            },

            category: { title: 'Prof. Nishant Gupta' },

            // keep raw for debugging
            // @ts-ignore
            _raw: v,
          } as unknown as Video
        })

        // debug - remove later
        console.log('Professor mappedVideos preview:', mappedVideos.slice(0, 3))

        setVideos(mappedVideos)
      } catch (error) {
        console.error('Failed to fetch professor videos:', error)
        setVideos([])
      } finally {
        setLoading(false)
      }
    }

    fetchProfessorVideos()
  }, [])

  if (loading) {
    return (
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-br from-amber-500 to-orange-600 p-2">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Expert Knowledge</h2>
              <p className="text-sm text-muted-foreground">
                Advanced tutorials by Prof. Nishant Gupta
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <VideoSkeleton key={idx} />
          ))}
        </div>
      </section>
    )
  }

  if (videos.length === 0) {
    return null
  }

  return (
    <section className="space-y-6 rounded-3xl border border-amber-200/50 bg-gradient-to-br from-amber-50/50 via-orange-50/30 to-background p-8 shadow-lg shadow-amber-500/5 dark:border-amber-900/30 dark:from-amber-950/20 dark:via-orange-950/10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-gradient-to-br from-amber-500 to-orange-600 p-2 shadow-lg shadow-amber-500/30">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent dark:from-amber-400 dark:to-orange-400">
              Expert Knowledge Hub
            </h2>
            <p className="text-sm text-muted-foreground">
              Advanced wireless communication tutorials by Prof. Nishant Gupta
            </p>
          </div>
        </div>

        <a
          href="https://www.youtube.com/@wireless_visionaries"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border-2 border-amber-500 bg-background px-4 py-2 text-sm font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-white dark:text-amber-400 dark:hover:text-white"
        >
          Visit Channel
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {videos.slice(0, 8).map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>

      {videos.length > 8 && (
        <div className="flex justify-center pt-4">
          <a
            href="https://www.youtube.com/@wireless_visionaries/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 font-semibold text-white shadow-lg shadow-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/40"
          >
            View All {videos.length} Videos
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      )}
    </section>
  )
}

/**
 * Small helper to parse ISO 8601 duration like "PT12M34S" -> seconds (approx).
 * Only used if you later supply contentDetails.duration from YouTube videos API.
 */
function parseISODuration(iso: string | undefined) {
  if (!iso) return undefined
  // very small parser (handles hours, minutes, seconds)
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return undefined
  const hours = Number(match[1] ?? 0)
  const minutes = Number(match[2] ?? 0)
  const seconds = Number(match[3] ?? 0)
  return hours * 3600 + minutes * 60 + seconds
}
