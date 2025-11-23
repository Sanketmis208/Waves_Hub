import { NextResponse } from 'next/server'
import { PATHWAYS, selectVideosForStep } from '@/lib/pathways'
import { getVideos } from '@/lib/video-service'

interface RouteContext {
  params: {
    slug: string
  }
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const pathway = PATHWAYS.find(entry => entry.slug === context.params.slug)
    if (!pathway) {
      return NextResponse.json({ error: 'Pathway not found' }, { status: 404 })
    }

    const videos = await getVideos()
    const resolved = {
      ...pathway,
      steps: pathway.steps.map(step => ({
        ...step,
        videos: selectVideosForStep(step, videos, 6),
      })),
    }

    return NextResponse.json({ pathway: resolved })
  } catch (error: any) {
    console.error('[api/pathways/:slug] Failed', error)
    return NextResponse.json({ error: error.message ?? 'Failed to load pathway' }, { status: 500 })
  }
}

