import { NextRequest, NextResponse } from 'next/server'
import { deleteNote, updateNote } from '@/lib/notes'

export async function PUT(request: NextRequest, context: { params: { noteId: string } }) {
  try {
    const { noteId } = context.params
    const payload = await request.json()
    const updated = await updateNote(noteId, {
      title: payload?.title,
      content: payload?.content,
    })

    if (!updated) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 })
    }

    return NextResponse.json({ note: updated })
  } catch (error) {
    console.error('[api/notes/:id] update error', error)
    return NextResponse.json({ error: 'Failed to update note' }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, context: { params: { noteId: string } }) {
  try {
    const { noteId } = context.params
    const deleted = await deleteNote(noteId)
    if (!deleted) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[api/notes/:id] delete error', error)
    return NextResponse.json({ error: 'Failed to delete note' }, { status: 500 })
  }
}

