import { notFound } from 'next/navigation'
import { getTopicBySlug } from '@/lib/topics'
import { getVideos } from '@/lib/video-service'
import { VideoCard } from '@/components/video-card'
import { NotesPanel } from '@/components/notes/notes-panel'

interface TopicPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: TopicPageProps) {
  const { slug } = await params
  const topic = getTopicBySlug(slug)
  if (!topic) return { title: 'Topic | WaveHub' }
  return {
    title: `${topic.title} | WaveHub`,
    description: topic.description,
  }
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params
  const topic = getTopicBySlug(slug)
  if (!topic) notFound()

  const videos = await getVideos()
  const topicVideos = videos.filter(video => video.category.slug === topic.slug)

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12">
        <section className={`space-y-4 rounded-3xl border border-border/60 bg-card/80 p-10 shadow-lg`}>
          <div className={`h-2 rounded-full bg-gradient-to-r ${topic.accent}`} />
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{topic.tagline}</p>
          <h1 className="text-4xl font-bold">{topic.title}</h1>
          <p className="text-lg text-muted-foreground">{topic.description}</p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Videos in this topic</h2>
          {topicVideos.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-border/70 p-8 text-center text-muted-foreground">
              No videos fetched yet for this topic. Try refreshing on the home page.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {topicVideos.map(video => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          )}
        </section>

        <NotesPanel resourceType="topic" resourceId={topic.slug} heading={`${topic.title} notes`} helper="Capture cross-video notes for this topic." />
      </div>
    </main>
  )
}

