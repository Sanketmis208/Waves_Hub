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
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/lib/video-metadata-store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deleteVideoAugmentation",
    ()=>deleteVideoAugmentation,
    "getAllVideoAugmentations",
    ()=>getAllVideoAugmentations,
    "getVideoAugmentation",
    ()=>getVideoAugmentation,
    "upsertVideoAugmentation",
    ()=>upsertVideoAugmentation
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
const METADATA_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'video-metadata.json');
let cache = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 30 * 1000;
async function ensureStoreFile() {
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].access(METADATA_PATH);
    } catch  {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(METADATA_PATH), {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(METADATA_PATH, JSON.stringify({}, null, 2), 'utf8');
    }
}
async function loadStore() {
    const now = Date.now();
    if (cache && now - cacheTimestamp < CACHE_TTL_MS) {
        return cache;
    }
    await ensureStoreFile();
    const content = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(METADATA_PATH, 'utf8');
    cache = content.trim() ? JSON.parse(content) : {};
    cacheTimestamp = now;
    return cache;
}
async function persistStore(store) {
    await ensureStoreFile();
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(METADATA_PATH, JSON.stringify(store, null, 2), 'utf8');
    cache = store;
    cacheTimestamp = Date.now();
}
async function getVideoAugmentation(videoId) {
    const store = await loadStore();
    return store[videoId];
}
async function getAllVideoAugmentations() {
    return await loadStore();
}
async function upsertVideoAugmentation(augmentation) {
    const store = await loadStore();
    store[augmentation.videoId] = augmentation;
    await persistStore(store);
    return augmentation;
}
async function deleteVideoAugmentation(videoId) {
    const store = await loadStore();
    if (store[videoId]) {
        delete store[videoId];
        await persistStore(store);
    }
}
}),
"[project]/lib/summarizer.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateVideoSummary",
    ()=>generateVideoSummary
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$youtube$2d$transcript$2f$dist$2f$youtube$2d$transcript$2e$esm$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/youtube-transcript/dist/youtube-transcript.esm.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/video-metadata-store.ts [app-route] (ecmascript)");
;
;
;
;
// UPDATED: Changed to use Groq API
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile' // Fast and accurate model
;
// Rate limiting: Track last request time to prevent hitting limits
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL_MS = 1000 // Groq is faster, 1 second is enough
;
async function waitForRateLimit() {
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;
    if (timeSinceLastRequest < MIN_REQUEST_INTERVAL_MS) {
        const waitTime = MIN_REQUEST_INTERVAL_MS - timeSinceLastRequest;
        console.log(`[summarizer] Rate limiting: waiting ${waitTime}ms before next request`);
        await new Promise((resolve)=>setTimeout(resolve, waitTime));
    }
    lastRequestTime = Date.now();
}
const summarySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    fiveLineSummary: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(5)).length(5),
    keyConcepts: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2)).min(3).max(12),
    difficulty: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'beginner',
        'intermediate',
        'expert'
    ]),
    equations: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional(),
    importantTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional(),
    detectedLanguage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    durationSeconds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    contentType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'tutorial',
        'lecture',
        'simulation',
        'exam',
        'interview'
    ]).optional(),
    durationBucket: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        '<10',
        '10-30',
        '30-60',
        '>60'
    ]).optional(),
    topicTags: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional()
});
async function generateVideoSummary(job) {
    console.log('[summarizer] ========== Starting summary generation ==========');
    console.log('[summarizer] Video ID:', job.videoId);
    console.log('[summarizer] API Key present:', !!GROQ_API_KEY);
    console.log('[summarizer] Fetching transcript for video:', job.videoId);
    const transcript = await fetchTranscript(job.videoId);
    // Fallback: use description if no transcript available
    let contentToSummarize = transcript.text;
    if (!contentToSummarize || contentToSummarize.trim().length < 50) {
        console.log('[summarizer] No transcript available, using description as fallback');
        contentToSummarize = `${job.title}\n\n${job.description}`.trim();
        if (contentToSummarize.length < 20) {
            console.warn('[summarizer] Very limited content available, but attempting to generate summary anyway');
            contentToSummarize = `${job.title}\n\nChannel: ${job.channelTitle}\n\n${job.description || 'No description available'}`.trim();
        }
        if (contentToSummarize.length < 10) {
            contentToSummarize = `${job.title} - ${job.channelTitle}`;
        }
    }
    console.log('[summarizer] Content to summarize, length:', contentToSummarize.length);
    const transcriptHash = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(contentToSummarize).digest('hex');
    const existing = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getVideoAugmentation"])(job.videoId);
    if (existing && existing.transcriptHash === transcriptHash) {
        console.log('[summarizer] Using cached summary (hash match)');
        return existing;
    }
    if (!GROQ_API_KEY) {
        throw new Error('GROQ_API_KEY is not configured. Please add it to .env.local');
    }
    // Apply rate limiting before making API call
    await waitForRateLimit();
    console.log('[summarizer] Calling Groq API...');
    const raw = await callGroqWithRetry(buildPrompt(job, contentToSummarize));
    console.log('[summarizer] Received response from Groq, parsing...');
    let parsed;
    try {
        parsed = summarySchema.parse(JSON.parse(scrubJson(raw)));
    } catch (error) {
        console.error('[summarizer] Failed to parse Groq response:', error.message);
        console.error('[summarizer] Raw response:', raw.substring(0, 500));
        throw new Error(`Failed to parse AI response: ${error.message}`);
    }
    const augmentation = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["upsertVideoAugmentation"])({
        videoId: job.videoId,
        fiveLineSummary: parsed.fiveLineSummary,
        keyConcepts: parsed.keyConcepts,
        difficulty: parsed.difficulty,
        equations: parsed.equations,
        importantTerms: parsed.importantTerms,
        detectedLanguage: parsed.detectedLanguage ?? transcript.language ?? 'en',
        durationSeconds: parsed.durationSeconds ?? transcript.durationSeconds,
        durationBucket: parsed.durationBucket,
        contentType: parsed.contentType,
        topicTags: parsed.topicTags,
        transcriptHash,
        lastUpdatedAt: new Date().toISOString(),
        autoGenerated: true
    });
    return augmentation;
}
async function callGroqWithRetry(prompt, maxRetries = 2) {
    if (!GROQ_API_KEY) {
        throw new Error('GROQ_API_KEY is not configured. Please add it to .env.local');
    }
    console.log('[summarizer] Starting Groq API call...');
    console.log('[summarizer] Model:', GROQ_MODEL);
    for(let attempt = 0; attempt < maxRetries; attempt++){
        try {
            console.log(`[summarizer] ===== Attempt ${attempt + 1}/${maxRetries} =====`);
            const requestStartTime = Date.now();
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
                            content: 'You are an expert wireless communications tutor. Summarize video content (transcript or description), detect concepts, estimate difficulty, and respond with valid JSON only. Your response must be valid JSON with no markdown formatting.'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.2,
                    max_tokens: 2000
                })
            });
            const requestDuration = Date.now() - requestStartTime;
            console.log(`[summarizer] ✅ API request completed in ${requestDuration}ms`);
            console.log('[summarizer] Response status:', response.status);
            // Handle rate limit with proper 429 status check
            if (response.status === 429) {
                const retryAfter = response.headers.get('Retry-After') || '60';
                const waitSeconds = parseInt(retryAfter, 10);
                console.error('[summarizer] ⚠️ Rate limit (429) detected');
                if (attempt < maxRetries - 1) {
                    console.warn(`[summarizer] Waiting ${waitSeconds}s before retry...`);
                    await new Promise((resolve)=>setTimeout(resolve, waitSeconds * 1000));
                    continue;
                }
                throw new Error(`Rate limit exceeded. Please wait ${waitSeconds} seconds before trying again.`);
            }
            if (!response.ok) {
                let errorBody = '';
                let errorMessage = 'Unknown error';
                try {
                    errorBody = await response.text();
                    const parsed = JSON.parse(errorBody);
                    errorMessage = parsed.error?.message || parsed.message || errorBody;
                } catch  {
                    errorMessage = errorBody || response.statusText;
                }
                console.error('[summarizer] ❌ API request failed');
                console.error('[summarizer] Status:', response.status);
                console.error('[summarizer] Error:', errorMessage);
                // Handle specific status codes
                if (response.status === 401 || response.status === 403) {
                    throw new Error('Invalid Groq API key. Please check your GROQ_API_KEY in .env.local');
                }
                if (response.status >= 500) {
                    if (attempt < maxRetries - 1) {
                        const delaySeconds = Math.pow(2, attempt + 1);
                        console.warn(`[summarizer] Server error (${response.status}). Retrying in ${delaySeconds}s...`);
                        await new Promise((resolve)=>setTimeout(resolve, delaySeconds * 1000));
                        continue;
                    }
                    throw new Error('The AI service is temporarily unavailable. Please try again in a few moments.');
                }
                // Generic error
                throw new Error(errorMessage);
            }
            const json = await response.json();
            console.log('[summarizer] Response received, parsing...');
            const text = json.choices?.[0]?.message?.content;
            if (!text) {
                console.error('[summarizer] ❌ No content in response');
                console.error('[summarizer] Response structure:', JSON.stringify(json, null, 2));
                throw new Error('Groq returned an empty response.');
            }
            console.log('[summarizer] ✅ Successfully extracted text from response');
            return text;
        } catch (error) {
            const isLastAttempt = attempt === maxRetries - 1;
            console.error('[summarizer] Error:', {
                message: error.message,
                attempt: attempt + 1,
                isLastAttempt
            });
            if (isLastAttempt) {
                throw error;
            }
            // For network errors, wait and retry
            if (error.message.includes('fetch') || error.message.includes('network')) {
                const delaySeconds = Math.pow(2, attempt + 1);
                console.warn(`[summarizer] Network error. Retrying in ${delaySeconds}s...`);
                await new Promise((resolve)=>setTimeout(resolve, delaySeconds * 1000));
                continue;
            }
            // Otherwise, throw immediately
            throw error;
        }
    }
    throw new Error('Failed to call Groq API after retries');
}
async function fetchTranscript(videoId) {
    const languageAttempts = [
        {
            lang: 'en'
        },
        {
            lang: 'en-US'
        },
        {
            lang: 'en-GB'
        },
        {}
    ];
    for (const attempt of languageAttempts){
        try {
            console.log(`[summarizer] Attempting to fetch transcript (lang: ${attempt.lang || 'auto'})...`);
            const segments = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$youtube$2d$transcript$2f$dist$2f$youtube$2d$transcript$2e$esm$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["YoutubeTranscript"].fetchTranscript(videoId, attempt);
            const text = segments.map((segment)=>segment.text).join(' ');
            const durationSeconds = segments.reduce((acc, segment)=>acc + (segment.duration || 0), 0);
            console.log('[summarizer] Transcript fetched successfully, segments:', segments.length);
            return {
                text,
                language: segments[0]?.language ?? attempt.lang ?? 'en',
                durationSeconds
            };
        } catch (error) {
            console.log(`[summarizer] Failed with lang ${attempt.lang || 'auto'}:`, error.message);
        }
    }
    console.warn('[summarizer] All transcript fetch attempts failed, will use description fallback');
    return {
        text: '',
        language: 'en',
        durationSeconds: undefined
    };
}
function buildPrompt(job, transcript) {
    const maxTranscript = transcript.length > 10000 ? `${transcript.slice(0, 10000)}…` : transcript;
    return `Analyze this video and provide a JSON response with the following structure:
{
  "fiveLineSummary": ["sentence 1", "sentence 2", "sentence 3", "sentence 4", "sentence 5"],
  "keyConcepts": ["concept1", "concept2", ...],
  "difficulty": "beginner" | "intermediate" | "expert",
  "equations": ["equation1", ...] (optional),
  "importantTerms": ["term1", ...] (optional),
  "detectedLanguage": "en",
  "durationSeconds": number (optional),
  "durationBucket": "<10" | "10-30" | "30-60" | ">60" (optional),
  "contentType": "tutorial" | "lecture" | "simulation" | "exam" | "interview" (optional),
  "topicTags": ["tag1", ...] (optional)
}

Video Title: ${job.title}
Channel: ${job.channelTitle}
Description: ${job.description}
Transcript/Content: ${maxTranscript}

IMPORTANT: Provide ONLY valid JSON in your response. No markdown code blocks, no backticks, no additional text. Just the JSON object.`;
}
function scrubJson(payload) {
    const trimmed = payload.trim();
    if (trimmed.startsWith('```')) {
        return trimmed.replace(/```json|```/g, '').trim();
    }
    return trimmed;
}
}),
"[project]/app/api/videos/[videoId]/summaries/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$summarizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/summarizer.ts [app-route] (ecmascript)");
;
;
async function POST(request, context) {
    // In Next.js 15+, params is a Promise that needs to be awaited
    const { videoId } = await context.params;
    console.log('[API] Received summary request for videoId:', videoId);
    if (!videoId) {
        console.error('[API] No videoId provided');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Video ID is required'
        }, {
            status: 400
        });
    }
    try {
        console.log('[API] Summary generation requested for video:', videoId);
        // Fetch the video details from your database/API
        const videoResponse = await fetch(`${request.nextUrl.origin}/api/videos/${videoId}`, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log('[API] Video fetch response status:', videoResponse.status);
        if (!videoResponse.ok) {
            const errorText = await videoResponse.text();
            let errorData;
            try {
                errorData = JSON.parse(errorText);
            } catch  {
                errorData = {
                    error: errorText
                };
            }
            console.error('[API] Failed to fetch video details');
            console.error('[API] Status:', videoResponse.status);
            console.error('[API] Error:', errorData);
            // Handle specific 404 case
            if (videoResponse.status === 404) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Video not found in database. Please make sure this video has been added to your library.'
                }, {
                    status: 404
                });
            }
            // Handle other errors
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: errorData.error || 'Failed to fetch video details'
            }, {
                status: videoResponse.status
            });
        }
        const videoData = await videoResponse.json();
        console.log('[API] Video data received:', {
            hasVideo: !!videoData.video,
            videoId: videoData.video?.videoId,
            title: videoData.video?.title
        });
        const video = videoData.video;
        if (!video) {
            console.error('[API] Video not found in response');
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Video not found in database'
            }, {
                status: 404
            });
        }
        console.log('[API] Generating summary for:', {
            videoId: video.videoId,
            title: video.title,
            channelTitle: video.channelTitle
        });
        // Generate the summary using Groq
        const summary = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$summarizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateVideoSummary"])({
            videoId: video.videoId,
            title: video.title,
            description: video.description || '',
            channelTitle: video.channelTitle || 'Unknown Channel'
        });
        console.log('[API] ✅ Summary generated successfully');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            summary,
            message: 'Summary generated successfully'
        });
    } catch (error) {
        console.error('[API] ❌ Error generating summary:', error);
        console.error('[API] Error details:', {
            message: error.message,
            stack: error.stack?.substring(0, 200)
        });
        // Handle specific error types
        if (error.message?.includes('Rate limit')) {
            console.warn('[API] Rate limit hit');
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: error.message,
                retryAfter: 60
            }, {
                status: 429,
                headers: {
                    'Retry-After': '60'
                }
            });
        }
        if (error.message?.includes('API key') || error.message?.includes('GROQ_API_KEY')) {
            console.error('[API] API key configuration error');
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'API configuration error. Please check server logs.'
            }, {
                status: 500
            });
        }
        if (error.message?.includes('transcript') || error.message?.includes('fetch')) {
            console.error('[API] Transcript fetch error');
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Unable to fetch video transcript. The video may not have captions available.'
            }, {
                status: 500
            });
        }
        // Generic error
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to generate summary',
            details: ("TURBOPACK compile-time truthy", 1) ? error.stack : "TURBOPACK unreachable"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a70e082c._.js.map