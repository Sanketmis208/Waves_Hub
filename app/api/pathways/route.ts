import { NextResponse } from 'next/server'
import { getVideos } from '@/lib/video-service'
import { buildPathwaysWithVideos } from '@/lib/pathways'

export async function GET() {
  try {
    const videos = await getVideos()
    const pathways = buildPathwaysWithVideos(videos)
    return NextResponse.json({ pathways })
  } catch (error: any) {
    console.error('[api/pathways] Failed', error)
    return NextResponse.json({ error: error.message ?? 'Failed to load pathways' }, { status: 500 })
  }
}

