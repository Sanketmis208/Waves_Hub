import fs from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'

export type NoteType = 'video' | 'topic'

export interface BaseNote {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface VideoNote extends BaseNote {
  type: 'video'
  videoId: string
}

export interface TopicNote extends BaseNote {
  type: 'topic'
  topic: string
}

export type Note = VideoNote | TopicNote

interface NotesStore {
  videoNotes: VideoNote[]
  topicNotes: TopicNote[]
}

const NOTES_FILE = path.join(process.cwd(), 'data', 'notes.json')

async function readStore(): Promise<NotesStore> {
  try {
    const file = await fs.readFile(NOTES_FILE, 'utf-8')
    return JSON.parse(file)
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      await writeStore({ videoNotes: [], topicNotes: [] })
      return { videoNotes: [], topicNotes: [] }
    }
    throw error
  }
}

async function writeStore(store: NotesStore) {
  await fs.mkdir(path.dirname(NOTES_FILE), { recursive: true })
  await fs.writeFile(NOTES_FILE, JSON.stringify(store, null, 2))
}

export async function getNotes(params: { videoId?: string; topic?: string } = {}) {
  const store = await readStore()
  const { videoId, topic } = params
  if (videoId) {
    return store.videoNotes.filter(note => note.videoId === videoId)
  }
  if (topic) {
    return store.topicNotes.filter(note => note.topic === topic)
  }
  return [...store.videoNotes, ...store.topicNotes]
}

export async function createNote(input: {
  type: NoteType
  videoId?: string
  topic?: string
  title?: string
  content: string
}): Promise<Note> {
  const now = new Date().toISOString()
  const note: Note =
    input.type === 'video'
      ? {
          id: randomUUID(),
          type: 'video',
          videoId: input.videoId!,
          title: input.title ?? 'Untitled note',
          content: input.content,
          createdAt: now,
          updatedAt: now,
        }
      : {
          id: randomUUID(),
          type: 'topic',
          topic: input.topic!,
          title: input.title ?? 'Untitled note',
          content: input.content,
          createdAt: now,
          updatedAt: now,
        }

  const store = await readStore()
  if (note.type === 'video') {
    if (!note.videoId) throw new Error('videoId is required for video notes')
    store.videoNotes.unshift(note)
  } else {
    if (!note.topic) throw new Error('topic is required for topic notes')
    store.topicNotes.unshift(note)
  }

  await writeStore(store)
  return note
}

export async function updateNote(id: string, content: { title?: string; content?: string }): Promise<Note | null> {
  const store = await readStore()
  const collections: (VideoNote | TopicNote)[][] = [store.videoNotes, store.topicNotes]

  for (const collection of collections) {
    const idx = collection.findIndex(note => note.id === id)
    if (idx !== -1) {
      const note = collection[idx]
      const updated: Note = {
        ...note,
        title: content.title ?? note.title,
        content: content.content ?? note.content,
        updatedAt: new Date().toISOString(),
      }
      collection[idx] = updated as any
      await writeStore(store)
      return updated
    }
  }

  return null
}

export async function deleteNote(id: string): Promise<boolean> {
  const store = await readStore()
  const originalLength = store.videoNotes.length + store.topicNotes.length

  store.videoNotes = store.videoNotes.filter(note => note.id !== id)
  store.topicNotes = store.topicNotes.filter(note => note.id !== id)

  const newLength = store.videoNotes.length + store.topicNotes.length
  if (newLength === originalLength) {
    return false
  }

  await writeStore(store)
  return true
}

