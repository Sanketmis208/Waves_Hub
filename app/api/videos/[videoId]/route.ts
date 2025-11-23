import { NextRequest, NextResponse } from 'next/server'
import { findVideoById, getRelatedVideos, getVideos, fetchVideoById } from '@/lib/video-service'

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ videoId: string }> },
) {
  try {
    const { videoId } = await context.params
    
    console.log('[api/videos/:id] Fetching video:', videoId)
    
    // First, try to find in cached videos
    const videos = await getVideos()
    console.log('[api/videos/:id] Total videos in cache:', videos.length)
    
    let video = findVideoById(videos, videoId)

    // If not found in cache, fetch directly from YouTube
    if (!video) {
      console.log('[api/videos/:id] Video not in cache, fetching from YouTube...')
      let video = await fetchVideoById(videoId)
      
      if (!video) {
        console.error('[api/videos/:id] Video not found:', videoId)
        return NextResponse.json({ 
          error: 'Video not found. Please check the video ID or make sure the video exists on YouTube.' 
        }, { status: 404 })
      }
      
      console.log('[api/videos/:id] Video fetched from YouTube:', video.title)
    } else {
      console.log('[api/videos/:id] Video found in cache:', video.title)
    }

    const related = getRelatedVideos(videos, video, 8)

    return NextResponse.json({
      video,
      related,
    })
  } catch (error: any) {
    console.error('[api/videos/:id] error', error)
    
    // Handle YouTube API quota errors
    if (error.message?.includes('quota exceeded')) {
      return NextResponse.json({ 
        error: 'YouTube API quota exceeded. Please try again later.' 
      }, { status: 503 })
    }
    
    return NextResponse.json({ 
      error: 'Failed to load video' 
    }, { status: 500 })
  }
}