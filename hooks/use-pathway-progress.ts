'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'

export type ProgressStatus = 'not-started' | 'in-progress' | 'completed'

interface ProgressShape {
  [pathwaySlug: string]: {
    [videoId: string]: ProgressStatus
  }
}

const STORAGE_KEY = 'wc-user-id'

export function usePathwayProgress() {
  const [userId, setUserId] = useState<string | null>(null)
  const [progress, setProgress] = useState<ProgressShape>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let id = localStorage.getItem(STORAGE_KEY)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(STORAGE_KEY, id)
    }
    setUserId(id)
  }, [])

  useEffect(() => {
    const loadProgress = async () => {
      if (!userId) return
      setLoading(true)
      const response = await fetch(`/api/pathways/progress?userId=${userId}`)
      if (response.ok) {
        const data = await response.json()
        setProgress(data.progress ?? {})
      }
      setLoading(false)
    }
    loadProgress()
  }, [userId])

  const updateProgress = useCallback(
    async (pathwaySlug: string, videoId: string, status: ProgressStatus) => {
      if (!userId) return
      setProgress(prev => ({
        ...prev,
        [pathwaySlug]: {
          ...(prev[pathwaySlug] ?? {}),
          [videoId]: status,
        },
      }))
      await fetch('/api/pathways/progress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, pathwaySlug, videoId, status }),
      })
    },
    [userId],
  )

  const stats = useMemo(() => {
    return Object.entries(progress).reduce(
      (acc, [pathway, videos]) => {
        const total = Object.keys(videos).length || 1
        const completed = Object.values(videos).filter(status => status === 'completed').length
        acc[pathway] = Math.round((completed / total) * 100)
        return acc
      },
      {} as Record<string, number>,
    )
  }, [progress])

  return {
    userId,
    progress,
    stats,
    loading,
    updateProgress,
  }
}

