'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { QUIZ_TOPICS, QuizDifficulty, QuizTopicId } from '@/lib/quiz-types'
import { Sparkles, Brain, Zap, Target } from 'lucide-react'

export default function QuizPage() {
  const router = useRouter()
  const [selectedTopic, setSelectedTopic] = useState<QuizTopicId | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuizDifficulty>('intermediate')
  const [questionCount, setQuestionCount] = useState(10)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateQuiz = async () => {
    if (!selectedTopic) {
      setError('Please select a topic')
      return
    }

    setIsGenerating(true)
    setError('')

    try {
      const response = await fetch('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId: selectedTopic,
          difficulty: selectedDifficulty,
          questionCount,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate quiz')
      }

      // Store quiz in sessionStorage and navigate to quiz page
      sessionStorage.setItem('currentQuiz', JSON.stringify(data.quiz))
      router.push(`/quiz/${data.quiz.id}`)

    } catch (err: any) {
      console.error('Error generating quiz:', err)
      setError(err.message || 'Failed to generate quiz')
    } finally {
      setIsGenerating(false)
    }
  }

  const difficultyIcons = {
    beginner: Brain,
    intermediate: Target,
    expert: Zap,
  }

  const difficultyColors = {
    beginner: 'bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400',
    intermediate: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-600 dark:text-yellow-400',
    expert: 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400',
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="mb-3 text-4xl font-bold">AI-Generated Quizzes</h1>
          <p className="text-lg text-muted-foreground">
            Test your knowledge of wireless communications with custom AI-generated quizzes
          </p>
        </div>

        <div className="space-y-8 rounded-3xl border border-border/60 bg-card/80 p-8 shadow-lg">
          {/* Topic Selection */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Select a Topic</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {QUIZ_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`rounded-xl border-2 p-4 text-left transition-all ${
                    selectedTopic === topic.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border/60 hover:border-primary/40 hover:bg-muted/50'
                  }`}
                >
                  <div className="font-semibold">{topic.name}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{topic.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Difficulty Level</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {(['beginner', 'intermediate', 'expert'] as QuizDifficulty[]).map((diff) => {
                const Icon = difficultyIcons[diff]
                return (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-all ${
                      selectedDifficulty === diff
                        ? `border-current ${difficultyColors[diff]}`
                        : 'border-border/60 hover:border-border'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-semibold capitalize">{diff}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Question Count */}
          <div>
            <h2 className="mb-4 text-xl font-semibold">Number of Questions</h2>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="5"
                max="20"
                step="5"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="flex-1"
              />
              <span className="min-w-[3rem] text-right text-2xl font-bold text-primary">
                {questionCount}
              </span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>5 questions</span>
              <span>20 questions</span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={handleGenerateQuiz}
            disabled={!selectedTopic || isGenerating}
            className="w-full rounded-full bg-primary py-4 text-lg font-semibold text-white transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 animate-pulse" />
                Generating Quiz...
              </span>
            ) : (
              'Generate Quiz'
            )}
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Powered by Groq AI • Questions generated in real-time
          </p>
        </div>
      </div>
    </main>
  )
}