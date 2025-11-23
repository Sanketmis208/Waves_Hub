import { NextRequest, NextResponse } from 'next/server'
import { generateQuiz } from '@/lib/quiz-generator'
import { QuizDifficulty, QuizTopicId, QUIZ_TOPICS } from '@/lib/quiz-types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topicId, difficulty, questionCount } = body

    console.log('[API quiz/generate] Request:', { topicId, difficulty, questionCount })

    // Validation
    if (!topicId) {
      return NextResponse.json(
        { error: 'Topic ID is required' },
        { status: 400 }
      )
    }

    const validTopic = QUIZ_TOPICS.find(t => t.id === topicId)
    if (!validTopic) {
      return NextResponse.json(
        { error: 'Invalid topic ID' },
        { status: 400 }
      )
    }

    const validDifficulties: QuizDifficulty[] = ['beginner', 'intermediate', 'expert']
    if (!difficulty || !validDifficulties.includes(difficulty)) {
      return NextResponse.json(
        { error: 'Invalid difficulty level. Must be: beginner, intermediate, or expert' },
        { status: 400 }
      )
    }

    const count = questionCount || 10
    if (count < 5 || count > 20) {
      return NextResponse.json(
        { error: 'Question count must be between 5 and 20' },
        { status: 400 }
      )
    }

    // Generate quiz
    const quiz = await generateQuiz({
      topicId: topicId as QuizTopicId,
      difficulty: difficulty as QuizDifficulty,
      questionCount: count,
    })

    console.log('[API quiz/generate] Quiz generated successfully:', quiz.id)

    return NextResponse.json({
      success: true,
      quiz,
    })

  } catch (error: any) {
    console.error('[API quiz/generate] Error:', error)

    if (error.message?.includes('Rate limit')) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again in a moment.' },
        { status: 429 }
      )
    }

    if (error.message?.includes('GROQ_API_KEY')) {
      return NextResponse.json(
        { error: 'Quiz generation is temporarily unavailable.' },
        { status: 503 }
      )
    }

    return NextResponse.json(
      { 
        error: error.message || 'Failed to generate quiz',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    )
  }
}