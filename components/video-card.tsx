'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Eye, MessageCircle, ThumbsUp } from 'lucide-react'
import { Video } from '@/types/video'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface VideoCardProps {
  video: Video
  variant?: 'default' | 'compact'
}

const numberFormatter = Intl.NumberFormat('en', { notation: 'compact' })

export function VideoCard({ video, variant = 'default' }: VideoCardProps) {
  return (
    <Link
      href={`/video/${video.videoId}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <div className="relative aspect-video overflow-hidden rounded-3xl rounded-b-none bg-muted">
          {video.thumbnailUrl ? (
            <Image
              src={video.thumbnailUrl}
              alt={video.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={variant === 'compact'}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">No thumbnail</div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
          <span className="text-[11px] uppercase tracking-wide text-white/60">Score</span>
          <span>{Math.round(video.score)}</span>
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-black/70 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      <div className="flex flex-1 flex-col space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge className={`rounded-full border-0 bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white shadow-sm ${video.category.accent}`}>
              {video.category.title}
            </Badge>
            <h3 className="line-clamp-2 font-semibold leading-snug text-foreground group-hover:text-primary">{video.title}</h3>
            <p className="text-sm text-muted-foreground">{video.channelTitle}</p>
          </div>
        </div>

        {variant === 'default' && (
          <p className="line-clamp-2 text-sm text-muted-foreground/80">{video.description}</p>
        )}

        {video.summary && (
          <div className="space-y-2 rounded-2xl border border-border/60 bg-muted/20 p-4 transition-colors group-hover:border-primary/50">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-primary">
                <SparkleDot />
                AI summary
              </span>
              {video.summary.difficulty && <DifficultyBadge level={video.summary.difficulty} />}
            </div>
            <ul className="space-y-1 text-xs text-muted-foreground">
              {video.summary.fiveLineSummary.slice(0, 5).map((line, idx) => (
                <li key={idx} className="line-clamp-1">
                  {line}
                </li>
              ))}
            </ul>
            {video.summary.keyConcepts?.length ? (
              <div className="flex flex-wrap gap-2">
                {video.summary.keyConcepts.slice(0, 4).map(concept => (
                  <span
                    key={concept}
                    className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-primary"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between rounded-2xl border border-border/60 px-4 py-2 text-xs text-muted-foreground">
          <Metric icon={<Eye className="h-3.5 w-3.5" />} label="Views" value={video.views} />
          <Metric icon={<ThumbsUp className="h-3.5 w-3.5" />} label="Likes" value={video.likes} />
          <Metric icon={<MessageCircle className="h-3.5 w-3.5" />} label="Comments" value={video.comments} />
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
            {new Date(video.publishedAt).toLocaleDateString()}
          </span>
          <span className="text-muted-foreground">{video.category.slug.toUpperCase()}</span>
        </div>
      </div>
    </Link>
  )
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <div className="flex items-center gap-1.5">
      {icon}
      <span className="font-semibold text-foreground">
        {typeof value === 'number' ? numberFormatter.format(value) : value}
      </span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  )
}

function DifficultyBadge({ level }: { level: NonNullable<Video['difficulty']> }) {
  const map: Record<typeof level, string> = {
    beginner: 'bg-emerald-500/20 text-emerald-600 border-emerald-500/40',
    intermediate: 'bg-amber-500/20 text-amber-700 border-amber-500/40',
    expert: 'bg-red-500/20 text-red-600 border-red-500/40',
  }
  return (
    <span className={cn('rounded-full border px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wide', map[level])}>
      {level}
    </span>
  )
}

function SparkleDot() {
  return <span className="inline-flex h-2 w-2 rounded-full bg-primary shadow-[0_0_12px] shadow-primary/50" />
}
