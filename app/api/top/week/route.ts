import { NextResponse } from 'next/server'
import { getTopVideos, getVideos } from '@/lib/video-service'

export async function GET() {
  try {
    const videos = await getVideos()
    const week = getTopVideos(videos, 'week', 10)
    return NextResponse.json({ videos: week })
  } catch (error) {
    console.error('[api/top/week] error', error)
    return NextResponse.json({ error: 'Failed to fetch weekly top videos' }, { status: 500 })
  }
}

