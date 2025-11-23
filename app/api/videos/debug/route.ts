import { NextResponse } from 'next/server'
import { getVideos } from '@/lib/video-service'

export async function GET() {
  try {
    const videos = await getVideos()
    
    return NextResponse.json({
      totalVideos: videos.length,
      videoIds: videos.slice(0, 20).map(v => ({
        id: v.videoId,
        title: v.title,
      })),
      message: 'Showing first 20 videos'
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load videos' }, { status: 500 })
  }
}