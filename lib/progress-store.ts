import { promises as fs } from 'fs'
import path from 'path'

export type ProgressStatus = 'not-started' | 'in-progress' | 'completed'

interface SerializedProgress {
  [userId: string]: {
    [pathwaySlug: string]: {
      [videoId: string]: ProgressStatus
    }
  }
}

const STORE_PATH = path.join(process.cwd(), 'data', 'pathway-progress.json')

let cache: SerializedProgress | null = null
let cacheTimestamp = 0
const CACHE_TTL_MS = 10 * 1000

async function ensureFile() {
  try {
    await fs.access(STORE_PATH)
  } catch {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true })
    await fs.writeFile(STORE_PATH, JSON.stringify({}, null, 2), 'utf8')
  }
}

async function loadStore() {
  const now = Date.now()
  if (cache && now - cacheTimestamp < CACHE_TTL_MS) {
    return cache
  }
  await ensureFile()
  const raw = await fs.readFile(STORE_PATH, 'utf8')
  cache = raw.trim() ? (JSON.parse(raw) as SerializedProgress) : {}
  cacheTimestamp = now
  return cache!
}

async function saveStore(store: SerializedProgress) {
  await ensureFile()
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf8')
  cache = store
  cacheTimestamp = Date.now()
}

export async function getProgress(userId: string) {
  const store = await loadStore()
  return store[userId] ?? {}
}

export async function updateProgress(params: {
  userId: string
  pathwaySlug: string
  videoId: string
  status: ProgressStatus
}) {
  const store = await loadStore()
  if (!store[params.userId]) {
    store[params.userId] = {}
  }
  if (!store[params.userId][params.pathwaySlug]) {
    store[params.userId][params.pathwaySlug] = {}
  }
  store[params.userId][params.pathwaySlug][params.videoId] = params.status
  await saveStore(store)
  return store[params.userId][params.pathwaySlug]
}

