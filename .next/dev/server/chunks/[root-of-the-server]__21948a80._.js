module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/quiz-types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QUIZ_TOPICS",
    ()=>QUIZ_TOPICS
]);
const QUIZ_TOPICS = [
    {
        id: '5g',
        name: '5G Technology',
        description: 'Fifth generation cellular networks'
    },
    {
        id: 'mimo',
        name: 'MIMO Systems',
        description: 'Multiple-Input Multiple-Output technology'
    },
    {
        id: 'antennas',
        name: 'Antennas',
        description: 'Antenna theory and design'
    },
    {
        id: 'modulation',
        name: 'Modulation',
        description: 'Signal modulation techniques'
    },
    {
        id: 'rf',
        name: 'RF Engineering',
        description: 'Radio frequency fundamentals'
    },
    {
        id: 'propagation',
        name: 'Wave Propagation',
        description: 'Signal propagation and path loss'
    },
    {
        id: 'ofdm',
        name: 'OFDM',
        description: 'Orthogonal Frequency Division Multiplexing'
    },
    {
        id: 'satellite',
        name: 'Satellite Communication',
        description: 'Satellite systems and links'
    },
    {
        id: 'iot',
        name: 'IoT Wireless',
        description: 'Internet of Things wireless protocols'
    },
    {
        id: 'beamforming',
        name: 'Beamforming',
        description: 'Directional signal transmission'
    }
];
}),
"[project]/lib/quiz-generator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateQuiz",
    ()=>generateQuiz
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$quiz$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/quiz-types.ts [app-route] (ecmascript)");
;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';
async function generateQuiz(options) {
    const { topicId, difficulty, questionCount = 10 } = options;
    if (!GROQ_API_KEY) {
        throw new Error('GROQ_API_KEY is not configured');
    }
    const topic = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$quiz$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUIZ_TOPICS"].find((t)=>t.id === topicId);
    if (!topic) {
        throw new Error(`Invalid topic ID: ${topicId}`);
    }
    console.log('[quiz-generator] Generating quiz:', {
        topic: topic.name,
        difficulty,
        questionCount
    });
    const prompt = buildQuizPrompt(topic.name, topic.description, difficulty, questionCount);
    try {
        const response = await fetch(GROQ_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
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
                max_tokens: 4000
            })
        });
        if (!response.ok) {
            const errorText = await response.text();
            console.error('[quiz-generator] API error:', response.status, errorText);
            if (response.status === 429) {
                throw new Error('Rate limit exceeded. Please try again in a moment.');
            }
            throw new Error(`Failed to generate quiz: ${response.statusText}`);
        }
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error('No content received from API');
        }
        // Parse the JSON response
        const parsedQuestions = parseQuizResponse(content);
        // Create the quiz object
        const quiz = {
            id: generateQuizId(topicId, difficulty),
            topic: topic.name,
            title: `${topic.name} - ${capitalizeFirst(difficulty)} Level`,
            description: topic.description,
            difficulty,
            questions: parsedQuestions,
            createdAt: new Date().toISOString()
        };
        console.log('[quiz-generator] Quiz generated successfully:', quiz.questions.length, 'questions');
        return quiz;
    } catch (error) {
        console.error('[quiz-generator] Error:', error);
        throw error;
    }
}
function buildQuizPrompt(topicName, topicDescription, difficulty, count) {
    const difficultyGuidelines = {
        beginner: 'Focus on fundamental concepts, definitions, and basic principles. Suitable for someone just learning the topic.',
        intermediate: 'Include practical applications, comparisons between technologies, and scenario-based questions. Assumes basic knowledge.',
        expert: 'Cover advanced concepts, edge cases, mathematical derivations, and industry-specific implementations. Requires deep expertise.'
    };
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

Generate exactly ${count} questions following this format. Output ONLY the JSON array, no other text.`;
}
function parseQuizResponse(content) {
    // Remove markdown code blocks if present
    let cleaned = content.trim();
    if (cleaned.startsWith('```json')) {
        cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/```\n?/g, '');
    }
    try {
        const parsed = JSON.parse(cleaned);
        if (!Array.isArray(parsed)) {
            throw new Error('Response is not an array');
        }
        // Validate and map to QuizQuestion format
        const questions = parsed.map((q, index)=>{
            if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) {
                throw new Error(`Invalid question format at index ${index}`);
            }
            if (typeof q.correctAnswer !== 'number' || q.correctAnswer < 0 || q.correctAnswer > 3) {
                throw new Error(`Invalid correctAnswer at index ${index}`);
            }
            return {
                id: `q_${Date.now()}_${index}`,
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation || 'No explanation provided.',
                difficulty: 'intermediate'
            };
        });
        return questions;
    } catch (error) {
        console.error('[quiz-generator] Parse error:', error.message);
        console.error('[quiz-generator] Content:', cleaned.substring(0, 500));
        throw new Error(`Failed to parse quiz response: ${error.message}`);
    }
}
function generateQuizId(topicId, difficulty) {
    const timestamp = Date.now();
    return `quiz_${topicId}_${difficulty}_${timestamp}`;
}
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
}),
"[project]/app/api/quiz/generate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$quiz$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/quiz-generator.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$quiz$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/quiz-types.ts [app-route] (ecmascript)");
;
;
;
async function POST(request) {
    try {
        const body = await request.json();
        const { topicId, difficulty, questionCount } = body;
        console.log('[API quiz/generate] Request:', {
            topicId,
            difficulty,
            questionCount
        });
        // Validation
        if (!topicId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Topic ID is required'
            }, {
                status: 400
            });
        }
        const validTopic = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$quiz$2d$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUIZ_TOPICS"].find((t)=>t.id === topicId);
        if (!validTopic) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid topic ID'
            }, {
                status: 400
            });
        }
        const validDifficulties = [
            'beginner',
            'intermediate',
            'expert'
        ];
        if (!difficulty || !validDifficulties.includes(difficulty)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid difficulty level. Must be: beginner, intermediate, or expert'
            }, {
                status: 400
            });
        }
        const count = questionCount || 10;
        if (count < 5 || count > 20) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Question count must be between 5 and 20'
            }, {
                status: 400
            });
        }
        // Generate quiz
        const quiz = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$quiz$2d$generator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateQuiz"])({
            topicId: topicId,
            difficulty: difficulty,
            questionCount: count
        });
        console.log('[API quiz/generate] Quiz generated successfully:', quiz.id);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            quiz
        });
    } catch (error) {
        console.error('[API quiz/generate] Error:', error);
        if (error.message?.includes('Rate limit')) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Rate limit exceeded. Please try again in a moment.'
            }, {
                status: 429
            });
        }
        if (error.message?.includes('GROQ_API_KEY')) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Quiz generation is temporarily unavailable.'
            }, {
                status: 503
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to generate quiz',
            details: ("TURBOPACK compile-time truthy", 1) ? error.stack : "TURBOPACK unreachable"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__21948a80._.js.map