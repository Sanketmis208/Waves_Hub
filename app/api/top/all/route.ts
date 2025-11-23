import { NextResponse } from 'next/server'
import { getTopVideos, getVideos } from '@/lib/video-service'

export async function GET() {
  try {
    const videos = await getVideos()
    const allTime = getTopVideos(videos, 'all', 12)
    return NextResponse.json({ videos: allTime })
  } catch (error) {
    console.error('[api/top/all] error', error)
    return NextResponse.json({ error: 'Failed to fetch all-time best videos' }, { status: 500 })
  }
}

