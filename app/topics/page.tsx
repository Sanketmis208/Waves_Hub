import Link from 'next/link'
import { TOPIC_DEFINITIONS } from '@/lib/topics'

export const metadata = {
  title: 'Topics | WaveHub',
  description: 'Curated wireless communication topics with study notes and playlists.',
}

export default function TopicsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12">
        <section className="space-y-4 rounded-3xl border border-border/70 bg-card/70 p-10 shadow-lg">
          <p className="text-sm uppercase tracking-wide text-primary">Browse topics</p>
          <h1 className="text-4xl font-bold leading-tight">Topic notebooks for every layer of wireless stacks.</h1>
          <p className="text-lg text-muted-foreground">
            Jump straight into curated notes and top-ranked tutorials organised by 5G systems, IoT protocols, antennas, and more.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          {TOPIC_DEFINITIONS.map(topic => (
            <Link
              key={topic.slug}
              href={`/topics/${topic.slug}`}
              className="group space-y-3 rounded-3xl border border-border/70 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`h-2 rounded-full bg-gradient-to-r ${topic.accent}`} />
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">{topic.title}</h2>
                  <p className="text-sm text-muted-foreground">{topic.description}</p>
                </div>
                <span className="text-sm font-semibold text-primary">View →</span>
              </div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{topic.tagline}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  )
}

