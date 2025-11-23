import { NextRequest, NextResponse } from 'next/server'
import { filterVideos, getVideos, VideoSort } from '@/lib/video-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') ?? ''
    const topic = (searchParams.get('topic') as any) ?? 'all'
    const sort = (searchParams.get('sort') as VideoSort | null) ?? 'relevance'
    const limit = Number(searchParams.get('limit') ?? '0')
    const refresh = searchParams.get('refresh') === 'true'
    const difficulty = parseMulti(searchParams, 'difficulty')
    const duration = parseMulti(searchParams, 'duration')
    const language = parseMulti(searchParams, 'language')
    const contentTypes = parseMulti(searchParams, 'contentType')
    const tags = parseMulti(searchParams, 'tag')

    let videos: any[] = []
    let apiError: string | null = null
    
    try {
      console.log('[api/videos] Fetching videos, refresh:', refresh)
      videos = await getVideos({ forceRefresh: refresh })
      console.log('[api/videos] Fetched', videos.length, 'videos')
    } catch (error: any) {
      console.error('[api/videos] Error fetching videos:', error)
      console.error('[api/videos] Error details:', error.message, error.stack)
      if (error.message?.includes('quota exceeded')) {
        apiError = 'YouTube API quota exceeded. Please try again later or increase your quota in Google Cloud Console.'
      } else if (error.message?.includes('not enabled') || error.message?.includes('accessNotConfigured') || error.message?.includes('SERVICE_DISABLED')) {
        // Extract the activation URL from the error message if present
        const urlMatch = error.message.match(/https:\/\/[^\s]+/);
        const activationUrl = urlMatch ? urlMatch[0] : 'https://console.developers.google.com/apis/api/youtube.googleapis.com/overview?project=559331878038';
        apiError = `YouTube Data API v3 is not enabled. Please enable it at: ${activationUrl}`
      } else {
        apiError = error.message || 'Failed to fetch videos from YouTube API'
      }
    }
    
    const filtered = filterVideos(videos, {
      search,
      topic,
      sort,
      limit: limit || undefined,
      difficulty: difficulty as any,
      duration: duration as any,
      language: language.length ? language : undefined,
      contentTypes: contentTypes as any,
      tags: tags.length ? tags : undefined,
    })

    // Check if API key is missing
    const apiKey = process.env.YOUTUBE_API_KEY
    if (!apiKey || apiKey === 'your_youtube_api_key_here') {
      return NextResponse.json({
        meta: {
          total: 0,
          search,
          topic,
          sort,
          error: 'YOUTUBE_API_KEY is not configured. Please set it in .env.local file.',
        },
        videos: [],
      })
    }
    
    if (apiError) {
      return NextResponse.json({
        meta: {
          total: 0,
          search,
          topic,
          sort,
          error: apiError,
        },
        videos: [],
      })
    }

    return NextResponse.json({
      meta: {
        total: filtered.length,
        search,
        topic,
        sort,
      },
      videos: filtered,
    })
  } catch (error) {
    console.error('[api/videos] error', error)
    return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 })
  }
}

function parseMulti(params: URLSearchParams, key: string) {
  const values = params.getAll(key)
  if (!values.length) {
    const single = params.get(`${key}[]`)
    if (single) values.push(single)
  }
  return values
    .flatMap(value => value.split(','))
    .map(value => value.trim())
    .filter(Boolean)
}
