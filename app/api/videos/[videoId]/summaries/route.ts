import { NextRequest, NextResponse } from 'next/server'
import { generateVideoSummary } from '@/lib/summarizer'

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ videoId: string }> }
) {
  // In Next.js 15+, params is a Promise that needs to be awaited
  const { videoId } = await context.params

  console.log('[API] Received summary request for videoId:', videoId)

  if (!videoId) {
    console.error('[API] No videoId provided')
    return NextResponse.json(
      { error: 'Video ID is required' },
      { status: 400 }
    )
  }

  try {
    console.log('[API] Summary generation requested for video:', videoId)
    
    // Fetch the video details from your database/API
    const videoResponse = await fetch(
      `${request.nextUrl.origin}/api/videos/${videoId}`,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
    
    console.log('[API] Video fetch response status:', videoResponse.status)
    
    if (!videoResponse.ok) {
      const errorText = await videoResponse.text()
      let errorData
      try {
        errorData = JSON.parse(errorText)
      } catch {
        errorData = { error: errorText }
      }
      
      console.error('[API] Failed to fetch video details')
      console.error('[API] Status:', videoResponse.status)
      console.error('[API] Error:', errorData)
      
      // Handle specific 404 case
      if (videoResponse.status === 404) {
        return NextResponse.json(
          { error: 'Video not found in database. Please make sure this video has been added to your library.' },
          { status: 404 }
        )
      }
      
      // Handle other errors
      return NextResponse.json(
        { error: errorData.error || 'Failed to fetch video details' },
        { status: videoResponse.status }
      )
    }

    const videoData = await videoResponse.json()
    console.log('[API] Video data received:', {
      hasVideo: !!videoData.video,
      videoId: videoData.video?.videoId,
      title: videoData.video?.title
    })

    const video = videoData.video

    if (!video) {
      console.error('[API] Video not found in response')
      return NextResponse.json(
        { error: 'Video not found in database' },
        { status: 404 }
      )
    }

    console.log('[API] Generating summary for:', {
      videoId: video.videoId,
      title: video.title,
      channelTitle: video.channelTitle
    })

    // Generate the summary using Groq
    const summary = await generateVideoSummary({
      videoId: video.videoId,
      title: video.title,
      description: video.description || '',
      channelTitle: video.channelTitle || 'Unknown Channel',
    })

    console.log('[API] ✅ Summary generated successfully')

    return NextResponse.json({
      success: true,
      summary,
      message: 'Summary generated successfully'
    })

  } catch (error: any) {
    console.error('[API] ❌ Error generating summary:', error)
    console.error('[API] Error details:', {
      message: error.message,
      stack: error.stack?.substring(0, 200)
    })
    
    // Handle specific error types
    if (error.message?.includes('Rate limit')) {
      console.warn('[API] Rate limit hit')
      return NextResponse.json(
        { 
          error: error.message,
          retryAfter: 60 
        },
        { 
          status: 429,
          headers: {
            'Retry-After': '60'
          }
        }
      )
    }

    if (error.message?.includes('API key') || error.message?.includes('GROQ_API_KEY')) {
      console.error('[API] API key configuration error')
      return NextResponse.json(
        { error: 'API configuration error. Please check server logs.' },
        { status: 500 }
      )
    }

    if (error.message?.includes('transcript') || error.message?.includes('fetch')) {
      console.error('[API] Transcript fetch error')
      return NextResponse.json(
        { error: 'Unable to fetch video transcript. The video may not have captions available.' },
        { status: 500 }
      )
    }

    // Generic error
    return NextResponse.json(
      { 
        error: error.message || 'Failed to generate summary',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    )
  }
}