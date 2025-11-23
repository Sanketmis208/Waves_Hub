export type QuizDifficulty = 'beginner' | 'intermediate' | 'expert'

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number // index of correct option (0-3)
  explanation: string
  difficulty: QuizDifficulty
}

export interface Quiz {
  id: string
  topic: string
  title: string
  description: string
  difficulty: QuizDifficulty
  questions: QuizQuestion[]
  createdAt: string
}

export interface QuizAttempt {
  quizId: string
  answers: number[] // user's selected answer indices
  score: number
  completedAt: string
}

// Wireless Communication topics for quiz generation
export const QUIZ_TOPICS = [
  { id: '5g', name: '5G Technology', description: 'Fifth generation cellular networks' },
  { id: 'mimo', name: 'MIMO Systems', description: 'Multiple-Input Multiple-Output technology' },
  { id: 'antennas', name: 'Antennas', description: 'Antenna theory and design' },
  { id: 'modulation', name: 'Modulation', description: 'Signal modulation techniques' },
  { id: 'rf', name: 'RF Engineering', description: 'Radio frequency fundamentals' },
  { id: 'propagation', name: 'Wave Propagation', description: 'Signal propagation and path loss' },
  { id: 'ofdm', name: 'OFDM', description: 'Orthogonal Frequency Division Multiplexing' },
  { id: 'satellite', name: 'Satellite Communication', description: 'Satellite systems and links' },
  { id: 'iot', name: 'IoT Wireless', description: 'Internet of Things wireless protocols' },
  { id: 'beamforming', name: 'Beamforming', description: 'Directional signal transmission' },
] as const

export type QuizTopicId = typeof QUIZ_TOPICS[number]['id']