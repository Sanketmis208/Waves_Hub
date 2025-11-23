import { VideoRecord } from '@/lib/video-service'
import { DifficultyLevel } from '@/lib/video-metadata-store'

export interface PathwayStep {
  id: string
  title: string
  description: string
  tags: string[]
  difficulty?: DifficultyLevel
}

export interface PathwayDefinition {
  slug: string
  title: string
  description: string
  theme: {
    accent: string
    gradient: string
  }
  steps: PathwayStep[]
}

export interface PathwayWithVideos extends PathwayDefinition {
  steps: (PathwayStep & { videos: VideoRecord[] })[]
}

export const PATHWAYS: PathwayDefinition[] = [
  {
    slug: 'rf-to-5g',
    title: 'RF to 5G Pro Track',
    description: 'Master the fundamentals from RF basics to mmWave 5G systems.',
    theme: {
      accent: 'from-pink-500 to-orange-500',
      gradient: 'bg-gradient-to-br from-[#ff7a18] via-[#af002d] to-[#319197]',
    },
    steps: [
      { id: 'rf-basics', title: 'RF Basics', description: 'Foundations of radio frequency theory.', tags: ['rf', 'basics'], difficulty: 'beginner' },
      { id: 'antenna-design', title: 'Antenna Design', description: 'Explore antennas and matching networks.', tags: ['antenna'], difficulty: 'intermediate' },
      { id: 'propagation', title: 'Propagation', description: 'Understand channel models and fading.', tags: ['propagation', 'fading'], difficulty: 'intermediate' },
      { id: 'five-g', title: '5G Systems', description: 'Dive into 5G NR and massive MIMO.', tags: ['5g', 'mimo'], difficulty: 'intermediate' },
      { id: 'mmwave', title: 'mmWave', description: 'High-frequency design and beamforming.', tags: ['mmwave', 'beamforming'], difficulty: 'expert' },
    ],
  },
  {
    slug: 'iot-wireless',
    title: 'IoT Wireless Architect',
    description: 'Design resilient IoT connectivity across BLE, LoRaWAN, NB-IoT, and Zigbee.',
    theme: {
      accent: 'from-emerald-500 to-blue-500',
      gradient: 'bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500',
    },
    steps: [
      { id: 'iot-overview', title: 'IoT Wireless Overview', description: 'Architectures, protocols, and trade-offs.', tags: ['iot', 'wireless'], difficulty: 'beginner' },
      { id: 'ble', title: 'Bluetooth Low Energy', description: 'Power-constrained design patterns.', tags: ['ble'], difficulty: 'intermediate' },
      { id: 'lorawan', title: 'LoRaWAN', description: 'LPWAN deployments and gateways.', tags: ['lorawan'], difficulty: 'intermediate' },
      { id: 'nbiot', title: 'NB-IoT', description: 'Cellular IoT coverage and QoS.', tags: ['nb-iot'], difficulty: 'intermediate' },
      { id: 'zigbee', title: 'Zigbee & Mesh', description: 'Mesh topologies and reliability.', tags: ['zigbee'], difficulty: 'intermediate' },
    ],
  },
  {
    slug: 'satcom',
    title: 'Satellite Communications Specialist',
    description: 'Learn satellite link budgeting, coding, and orbital mechanics.',
    theme: {
      accent: 'from-indigo-500 to-sky-500',
      gradient: 'bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-500',
    },
    steps: [
      { id: 'sat-basics', title: 'Satellite Basics', description: 'Constellations and payload design.', tags: ['satellite'], difficulty: 'beginner' },
      { id: 'link-budget', title: 'Link Budgeting', description: 'Budgets, G/T, EIRP, margins.', tags: ['link budget'], difficulty: 'intermediate' },
      { id: 'coding', title: 'Channel Coding', description: 'Error control schemes.', tags: ['coding'], difficulty: 'intermediate' },
      { id: 'orbits', title: 'Orbital Mechanics', description: 'LEO/MEO/GEO trade-offs.', tags: ['orbit'], difficulty: 'expert' },
    ],
  },
]

export function getPathways(): PathwayDefinition[] {
  return PATHWAYS
}

export function buildPathwaysWithVideos(videos: VideoRecord[], limitPerStep = 4): PathwayWithVideos[] {
  return PATHWAYS.map(pathway => ({
    ...pathway,
    steps: pathway.steps.map(step => ({
      ...step,
      videos: selectVideosForStep(step, videos, limitPerStep),
    })),
  }))
}

export function selectVideosForStep(step: PathwayStep, videos: VideoRecord[], limit = 4) {
  return videos
    .filter(video => {
      const matchesTag =
        step.tags.length === 0 ||
        step.tags.some(tag => video.topicTags?.map(t => t.toLowerCase()).includes(tag.toLowerCase()))
      const matchesDifficulty = step.difficulty ? video.difficulty === step.difficulty : true
      return matchesTag && matchesDifficulty
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

