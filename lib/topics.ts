export type TopicSlug =
  | 'basics'
  | 'next-gen'
  | 'satellite'
  | 'antenna-rf'
  | 'iot'

export interface TopicDefinition {
  slug: TopicSlug
  title: string
  description: string
  tagline: string
  accent: string
  gradient: string
  queries: string[]
  keywords: string[]
}

export const TOPIC_DEFINITIONS: TopicDefinition[] = [
  {
    slug: 'basics',
    title: 'Basics of Wireless Communication',
    description:
      'Foundations of RF propagation, modulation, and essential channel models for modern wireless systems.',
    tagline: 'Start with signal theory, spectrum, and how radios talk.',
    accent: 'from-sky-400/80 to-blue-500/80',
    gradient: 'bg-gradient-to-br from-sky-600/10 via-blue-500/5 to-transparent',
    queries: ['wireless communication basics', 'wireless communication fundamentals', 'rf basics tutorial'],
    keywords: [
      'wireless',
      'rf basics',
      'modulation',
      'channel',
      'propagation',
      'fading',
      'link budget',
      'basics',
    ],
  },
  {
    slug: 'next-gen',
    title: '5G & Next-Gen',
    description: 'Massive MIMO, beamforming, and ultra-reliable low-latency designs shaping 5G & 6G.',
    tagline: 'Deep dives into MIMO, OFDM, and next-gen RAN.',
    accent: 'from-violet-400/80 to-purple-500/80',
    gradient: 'bg-gradient-to-br from-violet-600/10 via-purple-500/5 to-transparent',
    queries: ['5G tutorial', 'massive mimo', 'lte advanced pro', '6g research tutorial'],
    keywords: ['5g', '6g', 'lte', 'nr', 'mimo', 'beamforming', 'ran', 'ofdm', 'next-gen'],
  },
  {
    slug: 'satellite',
    title: 'Satellite Communication',
    description: 'Link budget, orbital mechanics, and ground-segment design for satellite constellations.',
    tagline: 'LEO, MEO, GEO design principles and hands-on guides.',
    accent: 'from-amber-400/80 to-orange-500/80',
    gradient: 'bg-gradient-to-br from-amber-600/10 via-orange-500/5 to-transparent',
    queries: ['satellite communication tutorial', 'satellite link design', 'earth station design'],
    keywords: ['satellite', 'leo', 'geo', 'meo', 'orbital', 'ground station', 'space'],
  },
  {
    slug: 'antenna-rf',
    title: 'Antenna & RF Engineering',
    description: 'Practical antenna design, RF front-ends, and measurement techniques.',
    tagline: 'Design, tune, and visualize antenna performance.',
    accent: 'from-emerald-400/80 to-teal-500/80',
    gradient: 'bg-gradient-to-br from-emerald-600/10 via-teal-500/5 to-transparent',
    queries: ['antenna design tutorial', 'rf engineering basics', 'rf matching network'],
    keywords: ['antenna', 'rf', 'matching', 'impedance', 'waveguide', 'radiation', 'array'],
  },
  {
    slug: 'iot',
    title: 'IoT Wireless Systems',
    description: 'Bluetooth LE, LoRa, Zigbee, and cellular IoT stacks powering connected products.',
    tagline: 'Protocols, edge hardware, and scaled deployments.',
    accent: 'from-rose-400/80 to-pink-500/80',
    gradient: 'bg-gradient-to-br from-rose-600/10 via-pink-500/5 to-transparent',
    queries: ['iot wireless tutorial', 'bluetooth mesh', 'lorawan basics', 'zigbee vs thread'],
    keywords: ['iot', 'bluetooth', 'lora', 'zigbee', 'thread', 'nb-iot', 'lte-m'],
  },
]

const keywordMap = TOPIC_DEFINITIONS.flatMap(topic =>
  topic.keywords.map(keyword => [keyword.toLowerCase(), topic.slug] as const),
)

export function getTopicBySlug(slug: string): TopicDefinition | undefined {
  return TOPIC_DEFINITIONS.find(topic => topic.slug === slug)
}

export function detectTopicFromText(text: string): TopicDefinition {
  const normalized = text.toLowerCase()
  for (const [keyword, slug] of keywordMap) {
    if (normalized.includes(keyword)) {
      const topic = getTopicBySlug(slug)
      if (topic) return topic
    }
  }

  return TOPIC_DEFINITIONS[0]
}

export function topicLabelFromSlug(slug: TopicSlug): string {
  return getTopicBySlug(slug)?.title ?? TOPIC_DEFINITIONS[0].title
}

export function allSearchQueries(): { topic: TopicDefinition; query: string }[] {
  return TOPIC_DEFINITIONS.flatMap(topic => topic.queries.map(query => ({ topic, query })))
}

