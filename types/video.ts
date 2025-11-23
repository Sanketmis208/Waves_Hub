import { TopicDefinition } from '@/lib/topics'
import {
  ContentType,
  DifficultyLevel,
  DurationBucket,
  VideoAugmentation,
} from '@/lib/video-metadata-store'

export interface VideoSummaryMetadata extends VideoAugmentation {}

export interface Video {
  id: string
  videoId: string
  title: string
  channelTitle: string
  description: string
  thumbnailUrl: string
  category: TopicDefinition
  views: number
  likes: number
  comments: number
  publishedAt: string
  score: number
  difficulty?: DifficultyLevel
  durationSeconds?: number
  durationBucket?: DurationBucket
  language?: string
  contentType?: ContentType
  topicTags?: string[]
  summary?: VideoSummaryMetadata
}

