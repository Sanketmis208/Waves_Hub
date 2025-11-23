'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Quiz } from '@/lib/quiz-types'
import { CheckCircle2, XCircle, ArrowRight, ArrowLeft, Trophy } from 'lucide-react'

export default function QuizTakingPage() {
  const router = useRouter()
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([])
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    // Load quiz from sessionStorage
    const quizData = sessionStorage.getItem('currentQuiz')
    if (!quizData) {
      router.push('/quiz')
      return
    }

    const loadedQuiz: Quiz = JSON.parse(quizData)
    setQuiz(loadedQuiz)
    setSelectedAnswers(new Array(loadedQuiz.questions.length).fill(null))
  }, [router])

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResults) return

    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < (quiz?.questions.length || 0) - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    if (!quiz) return

    let correctCount = 0
    quiz.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++
      }
    })

    setScore(correctCount)
    setShowResults(true)
  }

  const handleRetry = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(quiz?.questions.length || 0).fill(null))
    setShowResults(false)
    setScore(0)
  }

  if (!quiz) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading quiz...</p>
      </div>
    )
  }

  const question = quiz.questions[currentQuestion]
  const isLastQuestion = currentQuestion === quiz.questions.length - 1
  const allAnswered = selectedAnswers.every((answer) => answer !== null)
  const userAnswer = selectedAnswers[currentQuestion]

  if (showResults) {
    const percentage = Math.round((score / quiz.questions.length) * 100)
    const passed = percentage >= 70

    return (
      <main className="min-h-screen bg-background py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-3xl border border-border/60 bg-card/80 p-8 text-center shadow-lg">
            <div className="mb-6 flex justify-center">
              <div className={`rounded-full p-6 ${passed ? 'bg-green-500/10' : 'bg-yellow-500/10'}`}>
                <Trophy className={`h-16 w-16 ${passed ? 'text-green-500' : 'text-yellow-500'}`} />
              </div>
            </div>

            <h1 className="mb-3 text-3xl font-bold">Quiz Complete!</h1>
            <p className="mb-8 text-lg text-muted-foreground">{quiz.title}</p>

            <div className="mb-8 space-y-4">
              <div className="rounded-xl bg-muted/50 p-6">
                <div className="text-6xl font-bold text-primary">{percentage}%</div>
                <div className="mt-2 text-muted-foreground">
                  {score} out of {quiz.questions.length} correct
                </div>
              </div>

              <div className="text-lg">
                {passed ? (
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    ✓ Excellent work! You've mastered this topic.
                  </span>
                ) : percentage >= 50 ? (
                  <span className="text-yellow-600 dark:text-yellow-400 font-semibold">
                    Good effort! Review the explanations and try again.
                  </span>
                ) : (
                  <span className="text-red-600 dark:text-red-400 font-semibold">
                    Keep studying! This is a challenging topic.
                  </span>
                )}
              </div>
            </div>

            {/* Review Answers */}
            <div className="mb-8 space-y-4 text-left">
              <h2 className="text-xl font-semibold">Review Your Answers</h2>
              {quiz.questions.map((q, index) => {
                const userAns = selectedAnswers[index]
                const isCorrect = userAns === q.correctAnswer

                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border-2 p-4 ${
                      isCorrect
                        ? 'border-green-500/30 bg-green-500/5'
                        : 'border-red-500/30 bg-red-500/5'
                    }`}
                  >
                    <div className="mb-2 flex items-start gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-500" />
                      ) : (
                        <XCircle className="mt-1 h-5 w-5 shrink-0 text-red-500" />
                      )}
                      <div className="flex-1">
                        <div className="font-semibold">Q{index + 1}: {q.question}</div>
                        <div className="mt-2 space-y-1 text-sm">
                          <div className={isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                            Your answer: {q.options[userAns!]}
                          </div>
                          {!isCorrect && (
                            <div className="text-green-600 dark:text-green-400">
                              Correct answer: {q.options[q.correctAnswer]}
                            </div>
                          )}
                          <div className="mt-2 text-muted-foreground italic">
                            {q.explanation}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleRetry}
                className="flex-1 rounded-full border-2 border-primary py-3 font-semibold text-primary transition-all hover:bg-primary/5"
              >
                Retry Quiz
              </button>
              <button
                onClick={() => router.push('/quiz')}
                className="flex-1 rounded-full bg-primary py-3 font-semibold text-white transition-all hover:bg-primary/90"
              >
                New Quiz
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-16">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{quiz.title}</h1>
            <p className="text-sm text-muted-foreground capitalize">
              {quiz.difficulty} • {quiz.questions.length} questions
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Question</div>
            <div className="text-2xl font-bold text-primary">
              {currentQuestion + 1}/{quiz.questions.length}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>

        <div className="rounded-3xl border border-border/60 bg-card/80 p-8 shadow-lg">
          <h2 className="mb-6 text-xl font-semibold leading-relaxed">{question.question}</h2>

          <div className="mb-8 space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full rounded-xl border-2 p-4 text-left transition-all ${
                  userAnswer === index
                    ? 'border-primary bg-primary/5'
                    : 'border-border/60 hover:border-primary/40 hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-semibold ${
                      userAnswer === index
                        ? 'border-primary bg-primary text-white'
                        : 'border-border'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 rounded-full border-2 border-border px-6 py-3 font-semibold transition-all hover:border-primary/40 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            {isLastQuestion ? (
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="flex-1 rounded-full bg-primary py-3 font-semibold text-white transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3 font-semibold text-white transition-all hover:bg-primary/90"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {!allAnswered && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Answer all questions before submitting
            </p>
          )}
        </div>
      </div>
    </main>
  )
}