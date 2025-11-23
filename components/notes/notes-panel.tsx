'use client'

import { useCallback, useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Loader2, PencilLine, Plus, Save, Trash2 } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  type: 'video' | 'topic'
}

interface NotesPanelProps {
  resourceType: 'video' | 'topic'
  resourceId: string
  heading?: string
  helper?: string
}

export function NotesPanel({ resourceType, resourceId, heading = 'Notes', helper }: NotesPanelProps) {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', content: '' })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const fetchNotes = useCallback(async () => {
    if (!resourceId) return
    setLoading(true)
    setError(null)
    try {
      const query = resourceType === 'video' ? `videoId=${resourceId}` : `topic=${resourceId}`
      const response = await fetch(`/api/notes?${query}`)
      if (!response.ok) throw new Error()
      const data = await response.json()
      setNotes(data.notes ?? [])
    } catch {
      setError('Unable to load notes right now.')
    } finally {
      setLoading(false)
    }
  }, [resourceId, resourceType])

  useEffect(() => {
    setForm({ title: '', content: '' })
    setEditingId(null)
    fetchNotes()
  }, [fetchNotes])

  const handleSave = async () => {
    if (!form.content.trim()) return
    setSaving(true)
    setError(null)

    try {
      if (editingId) {
        const response = await fetch(`/api/notes/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) throw new Error()
      } else {
        const response = await fetch('/api/notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: resourceType,
            videoId: resourceType === 'video' ? resourceId : undefined,
            topic: resourceType === 'topic' ? resourceId : undefined,
            ...form,
          }),
        })
        if (!response.ok) throw new Error()
      }
    } catch {
      setError('Could not save note.')
    }

    setForm({ title: '', content: '' })
    setEditingId(null)
    setSaving(false)
    fetchNotes()
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/notes/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error()
    } catch {
      setError('Could not delete note.')
      return
    }
    if (editingId === id) {
      setEditingId(null)
      setForm({ title: '', content: '' })
    }
    fetchNotes()
  }

  const startEdit = (note: Note) => {
    setEditingId(note.id)
    setForm({ title: note.title, content: note.content })
  }

  return (
    <div className="space-y-6 rounded-3xl border border-border/70 bg-card/80 p-6 shadow-lg shadow-black/5">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Plus className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">{heading}</h2>
        </div>
        <p className="text-sm text-muted-foreground">{helper ?? 'Capture quick takeaways or study notes. Markdown is supported.'}</p>
      </div>

      <div className="space-y-3 rounded-2xl border border-dashed border-border/70 bg-background/40 p-4">
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Input
          placeholder="Optional note title"
          value={form.title}
          onChange={event => setForm(prev => ({ ...prev, title: event.target.value }))}
        />
        <Textarea
          rows={4}
          placeholder="Write your note using Markdown... (e.g., **MIMO** relies on spatial multiplexing)."
          value={form.content}
          onChange={event => setForm(prev => ({ ...prev, content: event.target.value }))}
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{editingId ? 'Editing existing note' : 'New note'}</span>
          <Button onClick={handleSave} disabled={saving || !form.content.trim()} size="sm" className="gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {editingId ? 'Update' : 'Save'}
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading notes...
          </div>
        ) : notes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No notes yet — start the knowledge base above.</p>
        ) : (
          notes.map(note => (
            <article key={note.id} className="rounded-2xl border border-border/60 bg-background/40 p-4 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold">{note.title || 'Untitled note'}</h3>
                  <p className="text-xs text-muted-foreground">
                    Updated {new Date(note.updatedAt).toLocaleDateString()} • {note.type === 'video' ? 'Video note' : 'Topic note'}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={() => startEdit(note)}>
                    <PencilLine className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(note.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                className="mt-3 space-y-2 text-sm leading-relaxed text-foreground [&>p]:m-0 [&>ul]:ml-4 [&>ul]:list-disc [&>ol]:ml-4 [&>ol]:list-decimal"
              >
                {note.content}
              </ReactMarkdown>
            </article>
          ))
        )}
      </div>
    </div>
  )
}

