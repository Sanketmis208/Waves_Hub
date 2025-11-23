import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getProgress, updateProgress } from '@/lib/progress-store'

const payloadSchema = z.object({
  userId: z.string().min(3),
  pathwaySlug: z.string(),
  videoId: z.string(),
  status: z.enum(['not-started', 'in-progress', 'completed']),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 })
    }
    const progress = await getProgress(userId)
    return NextResponse.json({ progress })
  } catch (error: any) {
    console.error('[api/pathways/progress] GET failed', error)
    return NextResponse.json({ error: error.message ?? 'Failed to fetch progress' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const payload = payloadSchema.parse(body)
    const updated = await updateProgress(payload)
    return NextResponse.json({ progress: updated })
  } catch (error: any) {
    console.error('[api/pathways/progress] POST failed', error)
    const status = error instanceof z.ZodError ? 400 : 500
    return NextResponse.json({ error: error.message ?? 'Failed to update progress' }, { status })
  }
}

