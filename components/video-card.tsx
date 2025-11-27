import Link from 'next/link'
import Image from 'next/image'
import { Clock, Eye, ThumbsUp } from 'lucide-react'
import type { Video } from '@/types/video'

interface VideoCardProps {
  video: Video
  variant?: 'default' | 'compact' | 'mini'
}

export function VideoCard({ video, variant = 'default' }: VideoCardProps) {
  const compactNumber = Intl.NumberFormat('en', { notation: 'compact' })

  // Mini variant - very small cards
  if (variant === 'mini') {
    return (
      <Link
        href={`/video/${video.videoId}`}
        className="group block overflow-hidden rounded-lg border border-border/60 bg-card transition-all hover:border-primary/40 hover:shadow-lg"
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {video.durationBucket && (
            <div className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-semibold text-white">
              {video.durationBucket}min
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="mb-1 line-clamp-2 text-sm font-semibold leading-tight group-hover:text-primary">
            {video.title}
          </h3>
          
          <p className="mb-2 text-xs text-muted-foreground">
            {video.channelTitle}
          </p>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {compactNumber.format(video.views)}
            </span>
            <span className="flex items-center gap-1">
              <ThumbsUp className="h-3 w-3" />
              {compactNumber.format(video.likes)}
            </span>
          </div>
        </div>
      </Link>
    )
  }

  // Compact variant - medium size cards
  if (variant === 'compact') {
    return (
      <Link
        href={`/video/${video.videoId}`}
        className="group block overflow-hidden rounded-xl border border-border/60 bg-card transition-all hover:border-primary/40 hover:shadow-lg"
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {video.durationBucket && (
            <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold text-white">
              {video.durationBucket}min
            </div>
          )}
          {video.difficulty && (
            <div className="absolute left-2 top-2 rounded-full bg-primary/90 px-2 py-0.5 text-xs font-semibold text-white capitalize">
              {video.difficulty}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              {video.category.title}
            </span>
          </div>

          <h3 className="mb-2 line-clamp-2 text-base font-semibold leading-tight group-hover:text-primary">
            {video.title}
          </h3>
          
          <p className="mb-3 text-sm text-muted-foreground">
            {video.channelTitle}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {compactNumber.format(video.views)}
            </span>
            <span className="flex items-center gap-1">
              <ThumbsUp className="h-4 w-4" />
              {compactNumber.format(video.likes)}
            </span>
            {video.durationSeconds && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {Math.round(video.durationSeconds / 60)}m
              </span>
            )}
          </div>
        </div>
      </Link>
    )
  }

  // Default variant - original size
  return (
    <Link
      href={`/video/${video.videoId}`}
      className="group block overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all hover:border-primary/40 hover:shadow-xl"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {video.durationBucket && (
          <div className="absolute bottom-3 right-3 rounded-lg bg-black/80 px-3 py-1.5 text-sm font-semibold text-white">
            {video.durationBucket}min
          </div>
        )}
        {video.difficulty && (
          <div className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-sm font-semibold text-white capitalize">
            {video.difficulty}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            {video.category.title}
          </span>
        </div>

        <h3 className="mb-3 line-clamp-2 text-lg font-bold leading-tight group-hover:text-primary">
          {video.title}
        </h3>
        
        <p className="mb-4 text-sm text-muted-foreground">
          by {video.channelTitle}
        </p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Eye className="h-4 w-4" />
            {compactNumber.format(video.views)}
          </span>
          <span className="flex items-center gap-1.5">
            <ThumbsUp className="h-4 w-4" />
            {compactNumber.format(video.likes)}
          </span>
          {video.durationSeconds && (
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {Math.round(video.durationSeconds / 60)}m
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}