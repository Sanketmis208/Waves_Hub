export interface Pathway {
  id: string
  title: string
  description: string
  icon?: string
  duration?: string
  level?: string
}

export interface Video {
  id: string
  title: string
  url: string
  duration?: string
}

export interface PathwayWithVideos extends Pathway {
  videos: Video[]
}

export function buildPathwaysWithVideos(
  pathways: Pathway[],
  videos: Video[]
): PathwayWithVideos[] {
  return pathways.map(pathway => ({
    ...pathway,
    videos: videos.filter(video => video.id.startsWith(pathway.id)),
  }))
}
