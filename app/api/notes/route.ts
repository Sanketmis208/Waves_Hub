import { NextRequest, NextResponse } from 'next/server'
import { createNote, getNotes } from '@/lib/notes'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const videoId = searchParams.get('videoId') ?? undefined
    const topic = searchParams.get('topic') ?? undefined
    const notes = await getNotes({ videoId, topic })
    return NextResponse.json({ notes })
  } catch (error) {
    console.error('[api/notes] error', error)
    return NextResponse.json({ error: 'Failed to load notes' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    if (!payload?.content || !payload?.type) {
      return NextResponse.json({ error: 'Missing note content' }, { status: 400 })
    }

    if (payload.type === 'video' && !payload.videoId) {
      return NextResponse.json({ error: 'videoId is required for video notes' }, { status: 400 })
    }

    if (payload.type === 'topic' && !payload.topic) {
      return NextResponse.json({ error: 'topic is required for topic notes' }, { status: 400 })
    }

    const note = await createNote({
      type: payload.type,
      videoId: payload.videoId,
      topic: payload.topic,
      title: payload.title,
      content: payload.content,
    })

    return NextResponse.json({ note }, { status: 201 })
  } catch (error) {
    console.error('[api/notes] error', error)
    return NextResponse.json({ error: 'Failed to create note' }, { status: 500 })
  }
}

