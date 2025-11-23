import { Quiz, QuizQuestion, QuizDifficulty, QUIZ_TOPICS, QuizTopicId } from './quiz-types'

const GROQ_API_KEY = process.env.GROQ_API_KEY
const GROQ_API_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'llama-3.3-70b-versatile'

interface GenerateQuizOptions {
  topicId: QuizTopicId
  difficulty: QuizDifficulty
  questionCount?: number
}

export async function generateQuiz(options: GenerateQuizOptions): Promise<Quiz> {
  const { topicId, difficulty, questionCount = 10 } = options

  if (!GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not configured')
  }

  const topic = QUIZ_TOPICS.find(t => t.id === topicId)
  if (!topic) {
    throw new Error(`Invalid topic ID: ${topicId}`)
  }

  console.log('[quiz-generator] Generating quiz:', { topic: topic.name, difficulty, questionCount })

  const prompt = buildQuizPrompt(topic.name, topic.description, difficulty, questionCount)

  try {
    const response = await fetch(GROQ_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are an expert in wireless communications and RF engineering. You create educational quizzes that test deep understanding of technical concepts. Respond only with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 4000,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('[quiz-generator] API error:', response.status, errorText)
      
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again in a moment.')
      }
      
      throw new Error(`Failed to generate quiz: ${response.statusText}`)
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      throw new Error('No content received from API')
    }

    // Parse the JSON response
    const parsedQuestions = parseQuizResponse(content)

    // Create the quiz object
    const quiz: Quiz = {
      id: generateQuizId(topicId, difficulty),
      topic: topic.name,
      title: `${topic.name} - ${capitalizeFirst(difficulty)} Level`,
      description: topic.description,
      difficulty,
      questions: parsedQuestions,
      createdAt: new Date().toISOString(),
    }

    console.log('[quiz-generator] Quiz generated successfully:', quiz.questions.length, 'questions')

    return quiz

  } catch (error: any) {
    console.error('[quiz-generator] Error:', error)
    throw error
  }
}

function buildQuizPrompt(topicName: string, topicDescription: string, difficulty: QuizDifficulty, count: number): string {
  const difficultyGuidelines = {
    beginner: 'Focus on fundamental concepts, definitions, and basic principles. Suitable for someone just learning the topic.',
    intermediate: 'Include practical applications, comparisons between technologies, and scenario-based questions. Assumes basic knowledge.',
    expert: 'Cover advanced concepts, edge cases, mathematical derivations, and industry-specific implementations. Requires deep expertise.'
  }

  return `Generate ${count} multiple-choice quiz questions about ${topicName} (${topicDescription}) at ${difficulty} level.

Difficulty Guidelines: ${difficultyGuidelines[difficulty]}

Requirements:
- Each question must have exactly 4 options
- Only ONE option should be correct
- Include detailed explanations for the correct answer
- Questions should be technical and test real understanding
- Avoid questions that can be answered by simple memorization
- Include practical scenarios where applicable

Respond with ONLY a valid JSON array in this exact format:
[
  {
    "question": "What is the primary advantage of MIMO technology?",
    "options": [
      "Reduced power consumption",
      "Increased data throughput and reliability",
      "Lower frequency bands",
      "Simplified antenna design"
    ],
    "correctAnswer": 1,
    "explanation": "MIMO (Multiple-Input Multiple-Output) technology uses multiple antennas at both transmitter and receiver to increase data throughput through spatial multiplexing and improve reliability through diversity. This is the fundamental advantage over single-antenna systems."
  }
]

Generate exactly ${count} questions following this format. Output ONLY the JSON array, no other text.`
}

function parseQuizResponse(content: string): QuizQuestion[] {
  // Remove markdown code blocks if present
  let cleaned = content.trim()
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '')
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/```\n?/g, '')
  }

  try {
    const parsed = JSON.parse(cleaned)
    
    if (!Array.isArray(parsed)) {
      throw new Error('Response is not an array')
    }

    // Validate and map to QuizQuestion format
    const questions: QuizQuestion[] = parsed.map((q: any, index: number) => {
      if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`Invalid question format at index ${index}`)
      }

      if (typeof q.correctAnswer !== 'number' || q.correctAnswer < 0 || q.correctAnswer > 3) {
        throw new Error(`Invalid correctAnswer at index ${index}`)
      }

      return {
        id: `q_${Date.now()}_${index}`,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || 'No explanation provided.',
        difficulty: 'intermediate' as QuizDifficulty, // Will be set by quiz
      }
    })

    return questions

  } catch (error: any) {
    console.error('[quiz-generator] Parse error:', error.message)
    console.error('[quiz-generator] Content:', cleaned.substring(0, 500))
    throw new Error(`Failed to parse quiz response: ${error.message}`)
  }
}

function generateQuizId(topicId: string, difficulty: string): string {
  const timestamp = Date.now()
  return `quiz_${topicId}_${difficulty}_${timestamp}`
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}