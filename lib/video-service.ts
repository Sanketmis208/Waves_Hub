import { detectTopicFromText, allSearchQueries, TopicDefinition, TopicSlug } from './topics'
import {
  ContentType,
  DifficultyLevel,
  DurationBucket,
  getVideoAugmentation,
} from '@/lib/video-metadata-store'

export interface VideoRecord {
  id: string
  videoId: string
  title: string
  description: string
  channelTitle: string
  thumbnailUrl: string
  category: TopicDefinition
  views: number
  likes: number
  comments: number
  publishedAt: string
  score: number
  language?: string
  durationSeconds?: number
  durationBucket?: DurationBucket
  difficulty?: DifficultyLevel
  contentType?: ContentType
  topicTags?: string[]
  summary?: Awaited<ReturnType<typeof getVideoAugmentation>>
}

export async function syncVideoAugmentationIntoCache(videoId: string) {
  if (!cachedVideos) return
  const augmentation = await getVideoAugmentation(videoId)
  if (!augmentation) return
  cachedVideos = cachedVideos.map(video => {
    if (video.videoId !== videoId && video.id !== videoId) return video
    return {
      ...video,
      summary: augmentation,
      difficulty: augmentation.difficulty ?? video.difficulty,
      durationSeconds: augmentation.durationSeconds ?? video.durationSeconds,
      durationBucket: augmentation.durationBucket ?? video.durationBucket,
      language: augmentation.detectedLanguage ?? video.language,
      contentType: augmentation.contentType ?? video.contentType,
      topicTags: augmentation.topicTags ?? video.topicTags,
    }
  })
}

const CACHE_DURATION_MS = 1000 * 60 * 60 // 1 hour
let cachedVideos: VideoRecord[] | null = null
let lastFetchTimestamp = 0

const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3'

interface FetchOptions {
  forceRefresh?: boolean
}

export async function getVideos(options: FetchOptions = {}): Promise<VideoRecord[]> {
  const { forceRefresh = false } = options
  const now = Date.now()
  const isCacheStale = !cachedVideos || now - lastFetchTimestamp > CACHE_DURATION_MS

  if (!forceRefresh && cachedVideos && !isCacheStale) {
    return cachedVideos
  }

  const freshVideos = await fetchFromYoutube()
  cachedVideos = freshVideos
  lastFetchTimestamp = now
  return freshVideos
}

export function findVideoById(videos: VideoRecord[], videoId: string): VideoRecord | undefined {
  return videos.find(video => video.videoId === videoId || video.id === videoId)
}

export function getRelatedVideos(videos: VideoRecord[], video: VideoRecord, limit = 6): VideoRecord[] {
  return videos
    .filter(candidate => candidate.videoId !== video.videoId && candidate.category.slug === video.category.slug)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
/**
 * Fetch a single video from YouTube by its video ID
 * This is useful when a user directly accesses a video that wasn't in the initial search results
 */
export async function fetchVideoById(videoId: string): Promise<VideoRecord | null> {
  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey || apiKey === 'your_youtube_api_key_here') {
    console.error('[videos] Missing YOUTUBE_API_KEY')
    return null
  }

  try {
    console.log('[videos] Fetching single video:', videoId)
    
    // Fetch video details
    const statsData = await youtubeStatistics([videoId], apiKey)
    
    if (!statsData.items || statsData.items.length === 0) {
      console.log('[videos] Video not found:', videoId)
      return null
    }

    const item = statsData.items[0]
    const stats = item.statistics ?? {}
    const contentDetails = item.contentDetails ?? {}
    const snippet = item.snippet ?? {}
    
    const likes = Number(stats.likeCount ?? 0)
    const comments = Number(stats.commentCount ?? 0)
    const views = Number(stats.viewCount ?? 0)
    const description: string = snippet.description ?? ''
    const category = detectTopicFromText(`${snippet.title} ${description}`)
    const score = calculateScore(likes, comments, views)
    const durationSeconds = parseYouTubeDuration(contentDetails.duration)

    const record: VideoRecord = {
      id: videoId,
      videoId,
      title: snippet.title ?? 'Untitled',
      description,
      channelTitle: snippet.channelTitle ?? 'Unknown channel',
      thumbnailUrl: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.medium?.url ?? '',
      category,
      views,
      likes,
      comments,
      publishedAt: snippet.publishedAt ?? new Date().toISOString(),
      score,
      language: snippet.defaultLanguage ?? snippet.defaultAudioLanguage,
      durationSeconds,
      durationBucket: durationSeconds ? bucketizeDuration(durationSeconds) : undefined,
      difficulty: inferDifficultyFromMetadata(snippet.title ?? '', description),
      contentType: inferContentType(snippet.title ?? ''),
      topicTags: snippet.tags ?? detectTopicKeywords(description),
    }

    // Check for cached augmentation
    const augmentation = await getVideoAugmentation(videoId)
    if (augmentation) {
      record.summary = augmentation
      record.difficulty = augmentation.difficulty
      record.durationSeconds = augmentation.durationSeconds ?? record.durationSeconds
      record.durationBucket = augmentation.durationBucket ?? record.durationBucket
      record.language = augmentation.detectedLanguage ?? record.language
      record.contentType = augmentation.contentType ?? record.contentType
      record.topicTags = augmentation.topicTags ?? record.topicTags
    }

    // Add to cache if it exists
    if (cachedVideos) {
      const existingIndex = cachedVideos.findIndex(v => v.videoId === videoId)
      if (existingIndex >= 0) {
        cachedVideos[existingIndex] = record
      } else {
        cachedVideos.push(record)
      }
    }

    console.log('[videos] Successfully fetched video:', record.title)
    return record

  } catch (error: any) {
    console.error('[videos] Error fetching video by ID:', error.message)
    return null
  }
}

export type VideoSort = 'relevance' | 'top-week' | 'all-time'

export interface FilterOptions {
  search?: string
  topic?: TopicSlug | 'all'
  sort?: VideoSort
  limit?: number
  difficulty?: DifficultyLevel[]
  duration?: DurationBucket[]
  language?: string[]
  contentTypes?: ContentType[]
  tags?: string[]
}

export function filterVideos(videos: VideoRecord[], options: FilterOptions = {}) {
  const {
    search = '',
    topic = 'all',
    sort = 'relevance',
    limit,
    difficulty = [],
    duration = [],
    language = [],
    contentTypes = [],
    tags = [],
  } = options
  const query = search.trim().toLowerCase()

  let filtered = videos

  if (topic !== 'all') {
    filtered = filtered.filter(video => video.category.slug === topic)
  }

  if (query) {
    filtered = filtered
      .map(video => ({
        video,
        score: computeRelevanceScore(video, query),
      }))
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(entry => entry.video)
  }

  if (difficulty.length) {
    filtered = filtered.filter(video => video.difficulty && difficulty.includes(video.difficulty))
  }

  if (duration.length) {
    filtered = filtered.filter(video => video.durationBucket && duration.includes(video.durationBucket))
  }

  if (language.length) {
    filtered = filtered.filter(video => video.language && language.includes(video.language))
  }

  if (contentTypes.length) {
    filtered = filtered.filter(video => video.contentType && contentTypes.includes(video.contentType))
  }

  if (tags.length) {
    filtered = filtered.filter(video => {
      if (!video.topicTags?.length) return false
      return tags.every(tag => video.topicTags?.includes(tag))
    })
  }

  if (sort === 'top-week') {
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    filtered = filtered
      .filter(video => new Date(video.publishedAt).getTime() >= oneWeekAgo)
      .sort((a, b) => b.score - a.score)
  } else if (sort === 'all-time') {
    filtered = [...filtered].sort((a, b) => b.score - a.score)
  }

  if (limit) {
    filtered = filtered.slice(0, limit)
  }

  return filtered
}

export function getTopVideos(videos: VideoRecord[], scope: 'week' | 'all', limit = 8) {
  if (scope === 'week') {
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    return videos
      .filter(video => new Date(video.publishedAt).getTime() >= oneWeekAgo)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
  }

  return [...videos].sort((a, b) => b.score - a.score).slice(0, limit)
}

function computeRelevanceScore(video: VideoRecord, query: string) {
  const haystack = `${video.title} ${video.description} ${video.channelTitle}`.toLowerCase()
  if (!haystack.includes(query)) {
    return 0
  }

  const termMatches = haystack.split(query).length - 1
  return termMatches * 10 + video.score * 0.001
}

async function fetchFromYoutube(): Promise<VideoRecord[]> {
  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey || apiKey === 'your_youtube_api_key_here') {
    console.error('[videos] Missing or invalid YOUTUBE_API_KEY environment variable')
    console.error('[videos] Please set YOUTUBE_API_KEY in .env.local file')
    console.error('[videos] Get your API key from: https://console.cloud.google.com/apis/credentials')
    return []
  }

  console.log('[videos] Starting YouTube fetch with', allSearchQueries().length, 'search queries')
  const searchJobs = allSearchQueries()
  const videoMap = new Map<string, VideoRecord>()

  try {
    for (const job of searchJobs) {
      console.log('[videos] Searching for:', job.query)
      const searchData = await youtubeSearch(job.query, apiKey)
      if (!searchData?.items?.length) {
        console.log('[videos] No results for:', job.query)
        continue
      }

      console.log('[videos] Found', searchData.items.length, 'videos for:', job.query)
      const videoIds = searchData.items.map((item: any) => item.id.videoId).filter(Boolean)
      if (!videoIds.length) continue

      const statsData = await youtubeStatistics(videoIds, apiKey)
    for (const item of searchData.items) {
      const videoId = item.id.videoId
      if (!videoId) continue

      const statsEntry = statsData.items?.find((entry: any) => entry.id === videoId) ?? {}
      const stats = statsEntry.statistics ?? {}
      const contentDetails = statsEntry.contentDetails ?? {}
      const likes = Number(stats.likeCount ?? 0)
      const comments = Number(stats.commentCount ?? 0)
      const views = Number(stats.viewCount ?? 0)
      const snippet = item.snippet ?? {}
      const description: string = snippet.description ?? ''
      const category = detectTopicFromText(`${snippet.title} ${description}`)

      const score = calculateScore(likes, comments, views)
      const durationSeconds = parseYouTubeDuration(contentDetails.duration)

      const record: VideoRecord = {
        id: videoId,
        videoId,
        title: snippet.title ?? 'Untitled',
        description,
        channelTitle: snippet.channelTitle ?? 'Unknown channel',
        thumbnailUrl: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.medium?.url ?? '',
        category,
        views,
        likes,
        comments,
        publishedAt: snippet.publishedAt ?? new Date().toISOString(),
        score,
        language: snippet.defaultLanguage ?? snippet.defaultAudioLanguage,
        durationSeconds,
        durationBucket: durationSeconds ? bucketizeDuration(durationSeconds) : undefined,
        difficulty: inferDifficultyFromMetadata(snippet.title ?? '', description),
        contentType: inferContentType(snippet.title ?? ''),
        topicTags: snippet.tags ?? detectTopicKeywords(description),
      }

      const augmentation = await getVideoAugmentation(videoId)
      if (augmentation) {
        record.summary = augmentation
        record.difficulty = augmentation.difficulty
        record.durationSeconds = augmentation.durationSeconds ?? record.durationSeconds
        record.durationBucket = augmentation.durationBucket ?? record.durationBucket
        record.language = augmentation.detectedLanguage ?? record.language
        record.contentType = augmentation.contentType ?? record.contentType
        record.topicTags = augmentation.topicTags ?? record.topicTags
      }

      const existing = videoMap.get(videoId)
      if (!existing || existing.score < record.score) {
        videoMap.set(videoId, record)
      }
    }
    }
    
    const finalVideos = Array.from(videoMap.values())
    console.log('[videos] Total unique videos fetched:', finalVideos.length)
    return finalVideos.sort((a, b) => b.score - a.score)
  } catch (error: any) {
    console.error('[videos] Error fetching from YouTube:', error.message)
    console.error('[videos] Error stack:', error.stack)
    // If quota exceeded, return empty array instead of crashing
    if (error.message?.includes('quota exceeded')) {
      return []
    }
    throw error
  }
}

function calculateScore(likes: number, comments: number, views: number) {
  return likes * 0.5 + comments * 0.3 + views * 0.2
}

async function youtubeSearch(query: string, apiKey: string) {
  const url = new URL(`${YOUTUBE_API_BASE}/search`)
  url.searchParams.set('key', apiKey)
  url.searchParams.set('part', 'snippet')
  url.searchParams.set('type', 'video')
  url.searchParams.set('maxResults', '10')
  url.searchParams.set('order', 'relevance')
  url.searchParams.set('q', query)

  const response = await fetch(url, { next: { revalidate: 3600 } })
  if (!response.ok) {
    const errorText = await response.text()
    let errorData
    try {
      errorData = JSON.parse(errorText)
    } catch {
      errorData = { message: errorText }
    }
    
    if (errorData.error?.code === 403) {
      if (errorData.error?.reason === 'quotaExceeded') {
        console.error('[videos] YouTube API quota exceeded. Please wait or increase your quota.')
        throw new Error('YouTube API quota exceeded. Please try again later or increase your quota in Google Cloud Console.')
      } else if (errorData.error?.reason === 'accessNotConfigured' || errorData.error?.errors?.[0]?.reason === 'accessNotConfigured') {
        const activationUrl = errorData.error?.details?.[0]?.metadata?.activationUrl || 'https://console.developers.google.com/apis/api/youtube.googleapis.com/overview'
        console.error('[videos] YouTube Data API v3 is not enabled. Enable it at:', activationUrl)
        throw new Error(`YouTube Data API v3 is not enabled. Please enable it at: ${activationUrl}`)
      }
    }
    
    console.error('[videos] Search error', response.status, errorText)
    return null
  }
  return response.json()
}

async function youtubeStatistics(videoIds: string[], apiKey: string) {
  const url = new URL(`${YOUTUBE_API_BASE}/videos`)
  url.searchParams.set('key', apiKey)
  url.searchParams.set('part', 'statistics,contentDetails,snippet')
  url.searchParams.set('id', videoIds.join(','))

  const response = await fetch(url, { next: { revalidate: 3600 } })
  if (!response.ok) {
    const errorText = await response.text()
    let errorData
    try {
      errorData = JSON.parse(errorText)
    } catch {
      errorData = { message: errorText }
    }
    
    if (errorData.error?.code === 403) {
      if (errorData.error?.reason === 'quotaExceeded') {
        console.error('[videos] YouTube API quota exceeded. Please wait or increase your quota.')
        throw new Error('YouTube API quota exceeded. Please try again later or increase your quota in Google Cloud Console.')
      } else if (errorData.error?.reason === 'accessNotConfigured' || errorData.error?.errors?.[0]?.reason === 'accessNotConfigured') {
        const activationUrl = errorData.error?.details?.[0]?.metadata?.activationUrl || 'https://console.developers.google.com/apis/api/youtube.googleapis.com/overview'
        console.error('[videos] YouTube Data API v3 is not enabled. Enable it at:', activationUrl)
        throw new Error(`YouTube Data API v3 is not enabled. Please enable it at: ${activationUrl}`)
      }
    }
    
    console.error('[videos] Stats error', response.status, errorText)
    return { items: [] }
  }
  return response.json()
}

function parseYouTubeDuration(duration?: string) {
  if (!duration) return undefined
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return undefined
  const hours = Number(match[1] ?? 0)
  const minutes = Number(match[2] ?? 0)
  const seconds = Number(match[3] ?? 0)
  return hours * 3600 + minutes * 60 + seconds
}

function bucketizeDuration(seconds: number): DurationBucket {
  if (seconds <= 600) return '<10'
  if (seconds <= 1800) return '10-30'
  if (seconds <= 3600) return '30-60'
  return '>60'
}

function inferDifficultyFromMetadata(title: string, description: string): DifficultyLevel {
  const text = `${title} ${description}`.toLowerCase()
  if (text.includes('introduction') || text.includes('beginner') || text.includes('basics')) return 'beginner'
  if (text.includes('advanced') || text.includes('expert') || text.includes('research')) return 'expert'
  return 'intermediate'
}

function inferContentType(title: string): ContentType {
  const lowered = title.toLowerCase()
  if (lowered.includes('simulation') || lowered.includes('demo')) return 'simulation'
  if (lowered.includes('exam') || lowered.includes('test')) return 'exam'
  if (lowered.includes('lecture') || lowered.includes('class')) return 'lecture'
  if (lowered.includes('interview')) return 'interview'
  return 'tutorial'
}

function detectTopicKeywords(description: string) {
  const keywords = ['mimo', '5g', 'iot', 'rf', 'antenna', 'satellite', 'beamforming', 'ofdm', 'link budget', 'zigbee', 'lorawan']
  const normalized = description.toLowerCase()
  return keywords.filter(keyword => normalized.includes(keyword))
}

