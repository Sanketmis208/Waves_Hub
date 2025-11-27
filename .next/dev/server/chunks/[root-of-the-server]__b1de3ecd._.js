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
"[project]/lib/topics.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TOPIC_DEFINITIONS",
    ()=>TOPIC_DEFINITIONS,
    "allSearchQueries",
    ()=>allSearchQueries,
    "detectTopicFromText",
    ()=>detectTopicFromText,
    "getTopicBySlug",
    ()=>getTopicBySlug,
    "topicLabelFromSlug",
    ()=>topicLabelFromSlug
]);
const TOPIC_DEFINITIONS = [
    {
        slug: 'basics',
        title: 'Basics of Wireless Communication',
        description: 'Foundations of RF propagation, modulation, and essential channel models for modern wireless systems.',
        tagline: 'Start with signal theory, spectrum, and how radios talk.',
        accent: 'from-sky-400/80 to-blue-500/80',
        gradient: 'bg-gradient-to-br from-sky-600/10 via-blue-500/5 to-transparent',
        queries: [
            'wireless communication basics',
            'wireless communication fundamentals',
            'rf basics tutorial'
        ],
        keywords: [
            'wireless',
            'rf basics',
            'modulation',
            'channel',
            'propagation',
            'fading',
            'link budget',
            'basics'
        ]
    },
    {
        slug: 'next-gen',
        title: '5G & Next-Gen',
        description: 'Massive MIMO, beamforming, and ultra-reliable low-latency designs shaping 5G & 6G.',
        tagline: 'Deep dives into MIMO, OFDM, and next-gen RAN.',
        accent: 'from-violet-400/80 to-purple-500/80',
        gradient: 'bg-gradient-to-br from-violet-600/10 via-purple-500/5 to-transparent',
        queries: [
            '5G tutorial',
            'massive mimo',
            'lte advanced pro',
            '6g research tutorial'
        ],
        keywords: [
            '5g',
            '6g',
            'lte',
            'nr',
            'mimo',
            'beamforming',
            'ran',
            'ofdm',
            'next-gen'
        ]
    },
    {
        slug: 'satellite',
        title: 'Satellite Communication',
        description: 'Link budget, orbital mechanics, and ground-segment design for satellite constellations.',
        tagline: 'LEO, MEO, GEO design principles and hands-on guides.',
        accent: 'from-amber-400/80 to-orange-500/80',
        gradient: 'bg-gradient-to-br from-amber-600/10 via-orange-500/5 to-transparent',
        queries: [
            'satellite communication tutorial',
            'satellite link design',
            'earth station design'
        ],
        keywords: [
            'satellite',
            'leo',
            'geo',
            'meo',
            'orbital',
            'ground station',
            'space'
        ]
    },
    {
        slug: 'antenna-rf',
        title: 'Antenna & RF Engineering',
        description: 'Practical antenna design, RF front-ends, and measurement techniques.',
        tagline: 'Design, tune, and visualize antenna performance.',
        accent: 'from-emerald-400/80 to-teal-500/80',
        gradient: 'bg-gradient-to-br from-emerald-600/10 via-teal-500/5 to-transparent',
        queries: [
            'antenna design tutorial',
            'rf engineering basics',
            'rf matching network'
        ],
        keywords: [
            'antenna',
            'rf',
            'matching',
            'impedance',
            'waveguide',
            'radiation',
            'array'
        ]
    },
    {
        slug: 'iot',
        title: 'IoT Wireless Systems',
        description: 'Bluetooth LE, LoRa, Zigbee, and cellular IoT stacks powering connected products.',
        tagline: 'Protocols, edge hardware, and scaled deployments.',
        accent: 'from-rose-400/80 to-pink-500/80',
        gradient: 'bg-gradient-to-br from-rose-600/10 via-pink-500/5 to-transparent',
        queries: [
            'iot wireless tutorial',
            'bluetooth mesh',
            'lorawan basics',
            'zigbee vs thread'
        ],
        keywords: [
            'iot',
            'bluetooth',
            'lora',
            'zigbee',
            'thread',
            'nb-iot',
            'lte-m'
        ]
    }
];
const keywordMap = TOPIC_DEFINITIONS.flatMap((topic)=>topic.keywords.map((keyword)=>[
            keyword.toLowerCase(),
            topic.slug
        ]));
function getTopicBySlug(slug) {
    return TOPIC_DEFINITIONS.find((topic)=>topic.slug === slug);
}
function detectTopicFromText(text) {
    const normalized = text.toLowerCase();
    for (const [keyword, slug] of keywordMap){
        if (normalized.includes(keyword)) {
            const topic = getTopicBySlug(slug);
            if (topic) return topic;
        }
    }
    return TOPIC_DEFINITIONS[0];
}
function topicLabelFromSlug(slug) {
    return getTopicBySlug(slug)?.title ?? TOPIC_DEFINITIONS[0].title;
}
function allSearchQueries() {
    return TOPIC_DEFINITIONS.flatMap((topic)=>topic.queries.map((query)=>({
                topic,
                query
            })));
}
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
"[project]/lib/video-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchVideoById",
    ()=>fetchVideoById,
    "filterVideos",
    ()=>filterVideos,
    "findVideoById",
    ()=>findVideoById,
    "getRelatedVideos",
    ()=>getRelatedVideos,
    "getTopVideos",
    ()=>getTopVideos,
    "getVideos",
    ()=>getVideos,
    "syncVideoAugmentationIntoCache",
    ()=>syncVideoAugmentationIntoCache
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topics$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/topics.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/video-metadata-store.ts [app-route] (ecmascript)");
;
;
async function syncVideoAugmentationIntoCache(videoId) {
    if (!cachedVideos) return;
    const augmentation = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getVideoAugmentation"])(videoId);
    if (!augmentation) return;
    cachedVideos = cachedVideos.map((video)=>{
        if (video.videoId !== videoId && video.id !== videoId) return video;
        return {
            ...video,
            summary: augmentation,
            difficulty: augmentation.difficulty ?? video.difficulty,
            durationSeconds: augmentation.durationSeconds ?? video.durationSeconds,
            durationBucket: augmentation.durationBucket ?? video.durationBucket,
            language: augmentation.detectedLanguage ?? video.language,
            contentType: augmentation.contentType ?? video.contentType,
            topicTags: augmentation.topicTags ?? video.topicTags
        };
    });
}
const CACHE_DURATION_MS = 1000 * 60 * 60 // 1 hour
;
let cachedVideos = null;
let lastFetchTimestamp = 0;
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';
async function getVideos(options = {}) {
    const { forceRefresh = false } = options;
    const now = Date.now();
    const isCacheStale = !cachedVideos || now - lastFetchTimestamp > CACHE_DURATION_MS;
    if (!forceRefresh && cachedVideos && !isCacheStale) {
        return cachedVideos;
    }
    const freshVideos = await fetchFromYoutube();
    cachedVideos = freshVideos;
    lastFetchTimestamp = now;
    return freshVideos;
}
function findVideoById(videos, videoId) {
    return videos.find((video)=>video.videoId === videoId || video.id === videoId);
}
function getRelatedVideos(videos, video, limit = 6) {
    return videos.filter((candidate)=>candidate.videoId !== video.videoId && candidate.category.slug === video.category.slug).sort((a, b)=>b.score - a.score).slice(0, limit);
}
async function fetchVideoById(videoId) {
    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey || apiKey === 'your_youtube_api_key_here') {
        console.error('[videos] Missing YOUTUBE_API_KEY');
        return null;
    }
    try {
        console.log('[videos] Fetching single video:', videoId);
        // Fetch video details
        const statsData = await youtubeStatistics([
            videoId
        ], apiKey);
        if (!statsData.items || statsData.items.length === 0) {
            console.log('[videos] Video not found:', videoId);
            return null;
        }
        const item = statsData.items[0];
        const stats = item.statistics ?? {};
        const contentDetails = item.contentDetails ?? {};
        const snippet = item.snippet ?? {};
        const likes = Number(stats.likeCount ?? 0);
        const comments = Number(stats.commentCount ?? 0);
        const views = Number(stats.viewCount ?? 0);
        const description = snippet.description ?? '';
        const category = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topics$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectTopicFromText"])(`${snippet.title} ${description}`);
        const score = calculateScore(likes, comments, views);
        const durationSeconds = parseYouTubeDuration(contentDetails.duration);
        const record = {
            id: videoId,
            videoId,
            title: snippet.title ?? 'Untitled',
            description,
            channelTitle: snippet.channelTitle ?? 'Unknown channel',
            thumbnailUrl: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.medium?.url ?? '',
            category,
            views,
            likes,
            comments,
            publishedAt: snippet.publishedAt ?? new Date().toISOString(),
            score,
            language: snippet.defaultLanguage ?? snippet.defaultAudioLanguage,
            durationSeconds,
            durationBucket: durationSeconds ? bucketizeDuration(durationSeconds) : undefined,
            difficulty: inferDifficultyFromMetadata(snippet.title ?? '', description),
            contentType: inferContentType(snippet.title ?? ''),
            topicTags: snippet.tags ?? detectTopicKeywords(description)
        };
        // Check for cached augmentation
        const augmentation = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getVideoAugmentation"])(videoId);
        if (augmentation) {
            record.summary = augmentation;
            record.difficulty = augmentation.difficulty;
            record.durationSeconds = augmentation.durationSeconds ?? record.durationSeconds;
            record.durationBucket = augmentation.durationBucket ?? record.durationBucket;
            record.language = augmentation.detectedLanguage ?? record.language;
            record.contentType = augmentation.contentType ?? record.contentType;
            record.topicTags = augmentation.topicTags ?? record.topicTags;
        }
        // Add to cache if it exists
        if (cachedVideos) {
            const existingIndex = cachedVideos.findIndex((v)=>v.videoId === videoId);
            if (existingIndex >= 0) {
                cachedVideos[existingIndex] = record;
            } else {
                cachedVideos.push(record);
            }
        }
        console.log('[videos] Successfully fetched video:', record.title);
        return record;
    } catch (error) {
        console.error('[videos] Error fetching video by ID:', error.message);
        return null;
    }
}
function filterVideos(videos, options = {}) {
    const { search = '', topic = 'all', sort = 'relevance', limit, difficulty = [], duration = [], language = [], contentTypes = [], tags = [] } = options;
    const query = search.trim().toLowerCase();
    let filtered = videos;
    if (topic !== 'all') {
        filtered = filtered.filter((video)=>video.category.slug === topic);
    }
    if (query) {
        filtered = filtered.map((video)=>({
                video,
                score: computeRelevanceScore(video, query)
            })).filter((entry)=>entry.score > 0).sort((a, b)=>b.score - a.score).map((entry)=>entry.video);
    }
    if (difficulty.length) {
        filtered = filtered.filter((video)=>video.difficulty && difficulty.includes(video.difficulty));
    }
    if (duration.length) {
        filtered = filtered.filter((video)=>video.durationBucket && duration.includes(video.durationBucket));
    }
    if (language.length) {
        filtered = filtered.filter((video)=>video.language && language.includes(video.language));
    }
    if (contentTypes.length) {
        filtered = filtered.filter((video)=>video.contentType && contentTypes.includes(video.contentType));
    }
    if (tags.length) {
        filtered = filtered.filter((video)=>{
            if (!video.topicTags?.length) return false;
            return tags.every((tag)=>video.topicTags?.includes(tag));
        });
    }
    if (sort === 'top-week') {
        const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        filtered = filtered.filter((video)=>new Date(video.publishedAt).getTime() >= oneWeekAgo).sort((a, b)=>b.score - a.score);
    } else if (sort === 'all-time') {
        filtered = [
            ...filtered
        ].sort((a, b)=>b.score - a.score);
    }
    if (limit) {
        filtered = filtered.slice(0, limit);
    }
    return filtered;
}
function getTopVideos(videos, scope, limit = 8) {
    if (scope === 'week') {
        const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        return videos.filter((video)=>new Date(video.publishedAt).getTime() >= oneWeekAgo).sort((a, b)=>b.score - a.score).slice(0, limit);
    }
    return [
        ...videos
    ].sort((a, b)=>b.score - a.score).slice(0, limit);
}
function computeRelevanceScore(video, query) {
    const haystack = `${video.title} ${video.description} ${video.channelTitle}`.toLowerCase();
    if (!haystack.includes(query)) {
        return 0;
    }
    const termMatches = haystack.split(query).length - 1;
    return termMatches * 10 + video.score * 0.001;
}
async function fetchFromYoutube() {
    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey || apiKey === 'your_youtube_api_key_here') {
        console.error('[videos] Missing or invalid YOUTUBE_API_KEY environment variable');
        console.error('[videos] Please set YOUTUBE_API_KEY in .env.local file');
        console.error('[videos] Get your API key from: https://console.cloud.google.com/apis/credentials');
        return [];
    }
    console.log('[videos] Starting YouTube fetch with', (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topics$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["allSearchQueries"])().length, 'search queries');
    const searchJobs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topics$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["allSearchQueries"])();
    const videoMap = new Map();
    try {
        for (const job of searchJobs){
            console.log('[videos] Searching for:', job.query);
            const searchData = await youtubeSearch(job.query, apiKey);
            if (!searchData?.items?.length) {
                console.log('[videos] No results for:', job.query);
                continue;
            }
            console.log('[videos] Found', searchData.items.length, 'videos for:', job.query);
            const videoIds = searchData.items.map((item)=>item.id.videoId).filter(Boolean);
            if (!videoIds.length) continue;
            const statsData = await youtubeStatistics(videoIds, apiKey);
            for (const item of searchData.items){
                const videoId = item.id.videoId;
                if (!videoId) continue;
                const statsEntry = statsData.items?.find((entry)=>entry.id === videoId) ?? {};
                const stats = statsEntry.statistics ?? {};
                const contentDetails = statsEntry.contentDetails ?? {};
                const likes = Number(stats.likeCount ?? 0);
                const comments = Number(stats.commentCount ?? 0);
                const views = Number(stats.viewCount ?? 0);
                const snippet = item.snippet ?? {};
                const description = snippet.description ?? '';
                const category = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topics$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectTopicFromText"])(`${snippet.title} ${description}`);
                const score = calculateScore(likes, comments, views);
                const durationSeconds = parseYouTubeDuration(contentDetails.duration);
                const record = {
                    id: videoId,
                    videoId,
                    title: snippet.title ?? 'Untitled',
                    description,
                    channelTitle: snippet.channelTitle ?? 'Unknown channel',
                    thumbnailUrl: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.medium?.url ?? '',
                    category,
                    views,
                    likes,
                    comments,
                    publishedAt: snippet.publishedAt ?? new Date().toISOString(),
                    score,
                    language: snippet.defaultLanguage ?? snippet.defaultAudioLanguage,
                    durationSeconds,
                    durationBucket: durationSeconds ? bucketizeDuration(durationSeconds) : undefined,
                    difficulty: inferDifficultyFromMetadata(snippet.title ?? '', description),
                    contentType: inferContentType(snippet.title ?? ''),
                    topicTags: snippet.tags ?? detectTopicKeywords(description)
                };
                const augmentation = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$metadata$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getVideoAugmentation"])(videoId);
                if (augmentation) {
                    record.summary = augmentation;
                    record.difficulty = augmentation.difficulty;
                    record.durationSeconds = augmentation.durationSeconds ?? record.durationSeconds;
                    record.durationBucket = augmentation.durationBucket ?? record.durationBucket;
                    record.language = augmentation.detectedLanguage ?? record.language;
                    record.contentType = augmentation.contentType ?? record.contentType;
                    record.topicTags = augmentation.topicTags ?? record.topicTags;
                }
                const existing = videoMap.get(videoId);
                if (!existing || existing.score < record.score) {
                    videoMap.set(videoId, record);
                }
            }
        }
        const finalVideos = Array.from(videoMap.values());
        console.log('[videos] Total unique videos fetched:', finalVideos.length);
        return finalVideos.sort((a, b)=>b.score - a.score);
    } catch (error) {
        console.error('[videos] Error fetching from YouTube:', error.message);
        console.error('[videos] Error stack:', error.stack);
        // If quota exceeded, return empty array instead of crashing
        if (error.message?.includes('quota exceeded')) {
            return [];
        }
        throw error;
    }
}
function calculateScore(likes, comments, views) {
    return likes * 0.5 + comments * 0.3 + views * 0.2;
}
async function youtubeSearch(query, apiKey) {
    const url = new URL(`${YOUTUBE_API_BASE}/search`);
    url.searchParams.set('key', apiKey);
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('type', 'video');
    url.searchParams.set('maxResults', '10');
    url.searchParams.set('order', 'relevance');
    url.searchParams.set('q', query);
    const response = await fetch(url, {
        next: {
            revalidate: 3600
        }
    });
    if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
            errorData = JSON.parse(errorText);
        } catch  {
            errorData = {
                message: errorText
            };
        }
        if (errorData.error?.code === 403) {
            if (errorData.error?.reason === 'quotaExceeded') {
                console.error('[videos] YouTube API quota exceeded. Please wait or increase your quota.');
                throw new Error('YouTube API quota exceeded. Please try again later or increase your quota in Google Cloud Console.');
            } else if (errorData.error?.reason === 'accessNotConfigured' || errorData.error?.errors?.[0]?.reason === 'accessNotConfigured') {
                const activationUrl = errorData.error?.details?.[0]?.metadata?.activationUrl || 'https://console.developers.google.com/apis/api/youtube.googleapis.com/overview';
                console.error('[videos] YouTube Data API v3 is not enabled. Enable it at:', activationUrl);
                throw new Error(`YouTube Data API v3 is not enabled. Please enable it at: ${activationUrl}`);
            }
        }
        console.error('[videos] Search error', response.status, errorText);
        return null;
    }
    return response.json();
}
async function youtubeStatistics(videoIds, apiKey) {
    const url = new URL(`${YOUTUBE_API_BASE}/videos`);
    url.searchParams.set('key', apiKey);
    url.searchParams.set('part', 'statistics,contentDetails,snippet');
    url.searchParams.set('id', videoIds.join(','));
    const response = await fetch(url, {
        next: {
            revalidate: 3600
        }
    });
    if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
            errorData = JSON.parse(errorText);
        } catch  {
            errorData = {
                message: errorText
            };
        }
        if (errorData.error?.code === 403) {
            if (errorData.error?.reason === 'quotaExceeded') {
                console.error('[videos] YouTube API quota exceeded. Please wait or increase your quota.');
                throw new Error('YouTube API quota exceeded. Please try again later or increase your quota in Google Cloud Console.');
            } else if (errorData.error?.reason === 'accessNotConfigured' || errorData.error?.errors?.[0]?.reason === 'accessNotConfigured') {
                const activationUrl = errorData.error?.details?.[0]?.metadata?.activationUrl || 'https://console.developers.google.com/apis/api/youtube.googleapis.com/overview';
                console.error('[videos] YouTube Data API v3 is not enabled. Enable it at:', activationUrl);
                throw new Error(`YouTube Data API v3 is not enabled. Please enable it at: ${activationUrl}`);
            }
        }
        console.error('[videos] Stats error', response.status, errorText);
        return {
            items: []
        };
    }
    return response.json();
}
function parseYouTubeDuration(duration) {
    if (!duration) return undefined;
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return undefined;
    const hours = Number(match[1] ?? 0);
    const minutes = Number(match[2] ?? 0);
    const seconds = Number(match[3] ?? 0);
    return hours * 3600 + minutes * 60 + seconds;
}
function bucketizeDuration(seconds) {
    if (seconds <= 600) return '<10';
    if (seconds <= 1800) return '10-30';
    if (seconds <= 3600) return '30-60';
    return '>60';
}
function inferDifficultyFromMetadata(title, description) {
    const text = `${title} ${description}`.toLowerCase();
    if (text.includes('introduction') || text.includes('beginner') || text.includes('basics')) return 'beginner';
    if (text.includes('advanced') || text.includes('expert') || text.includes('research')) return 'expert';
    return 'intermediate';
}
function inferContentType(title) {
    const lowered = title.toLowerCase();
    if (lowered.includes('simulation') || lowered.includes('demo')) return 'simulation';
    if (lowered.includes('exam') || lowered.includes('test')) return 'exam';
    if (lowered.includes('lecture') || lowered.includes('class')) return 'lecture';
    if (lowered.includes('interview')) return 'interview';
    return 'tutorial';
}
function detectTopicKeywords(description) {
    const keywords = [
        'mimo',
        '5g',
        'iot',
        'rf',
        'antenna',
        'satellite',
        'beamforming',
        'ofdm',
        'link budget',
        'zigbee',
        'lorawan'
    ];
    const normalized = description.toLowerCase();
    return keywords.filter((keyword)=>normalized.includes(keyword));
}
}),
"[project]/lib/pathways.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PATHWAYS",
    ()=>PATHWAYS,
    "buildPathwaysWithVideos",
    ()=>buildPathwaysWithVideos,
    "getPathways",
    ()=>getPathways,
    "selectVideosForStep",
    ()=>selectVideosForStep
]);
const PATHWAYS = [
    {
        slug: 'rf-to-5g',
        title: 'RF to 5G Pro Track',
        description: 'Master the fundamentals from RF basics to mmWave 5G systems.',
        theme: {
            accent: 'from-pink-500 to-orange-500',
            gradient: 'bg-gradient-to-br from-[#ff7a18] via-[#af002d] to-[#319197]'
        },
        steps: [
            {
                id: 'rf-basics',
                title: 'RF Basics',
                description: 'Foundations of radio frequency theory.',
                tags: [
                    'rf',
                    'basics'
                ],
                difficulty: 'beginner'
            },
            {
                id: 'antenna-design',
                title: 'Antenna Design',
                description: 'Explore antennas and matching networks.',
                tags: [
                    'antenna'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'propagation',
                title: 'Propagation',
                description: 'Understand channel models and fading.',
                tags: [
                    'propagation',
                    'fading'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'five-g',
                title: '5G Systems',
                description: 'Dive into 5G NR and massive MIMO.',
                tags: [
                    '5g',
                    'mimo'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'mmwave',
                title: 'mmWave',
                description: 'High-frequency design and beamforming.',
                tags: [
                    'mmwave',
                    'beamforming'
                ],
                difficulty: 'expert'
            }
        ]
    },
    {
        slug: 'iot-wireless',
        title: 'IoT Wireless Architect',
        description: 'Design resilient IoT connectivity across BLE, LoRaWAN, NB-IoT, and Zigbee.',
        theme: {
            accent: 'from-emerald-500 to-blue-500',
            gradient: 'bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500'
        },
        steps: [
            {
                id: 'iot-overview',
                title: 'IoT Wireless Overview',
                description: 'Architectures, protocols, and trade-offs.',
                tags: [
                    'iot',
                    'wireless'
                ],
                difficulty: 'beginner'
            },
            {
                id: 'ble',
                title: 'Bluetooth Low Energy',
                description: 'Power-constrained design patterns.',
                tags: [
                    'ble'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'lorawan',
                title: 'LoRaWAN',
                description: 'LPWAN deployments and gateways.',
                tags: [
                    'lorawan'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'nbiot',
                title: 'NB-IoT',
                description: 'Cellular IoT coverage and QoS.',
                tags: [
                    'nb-iot'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'zigbee',
                title: 'Zigbee & Mesh',
                description: 'Mesh topologies and reliability.',
                tags: [
                    'zigbee'
                ],
                difficulty: 'intermediate'
            }
        ]
    },
    {
        slug: 'satcom',
        title: 'Satellite Communications Specialist',
        description: 'Learn satellite link budgeting, coding, and orbital mechanics.',
        theme: {
            accent: 'from-indigo-500 to-sky-500',
            gradient: 'bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-500'
        },
        steps: [
            {
                id: 'sat-basics',
                title: 'Satellite Basics',
                description: 'Constellations and payload design.',
                tags: [
                    'satellite'
                ],
                difficulty: 'beginner'
            },
            {
                id: 'link-budget',
                title: 'Link Budgeting',
                description: 'Budgets, G/T, EIRP, margins.',
                tags: [
                    'link budget'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'coding',
                title: 'Channel Coding',
                description: 'Error control schemes.',
                tags: [
                    'coding'
                ],
                difficulty: 'intermediate'
            },
            {
                id: 'orbits',
                title: 'Orbital Mechanics',
                description: 'LEO/MEO/GEO trade-offs.',
                tags: [
                    'orbit'
                ],
                difficulty: 'expert'
            }
        ]
    }
];
function getPathways() {
    return PATHWAYS;
}
function buildPathwaysWithVideos(videos, limitPerStep = 4) {
    return PATHWAYS.map((pathway)=>({
            ...pathway,
            steps: pathway.steps.map((step)=>({
                    ...step,
                    videos: selectVideosForStep(step, videos, limitPerStep)
                }))
        }));
}
function selectVideosForStep(step, videos, limit = 4) {
    return videos.filter((video)=>{
        const matchesTag = step.tags.length === 0 || step.tags.some((tag)=>video.topicTags?.map((t)=>t.toLowerCase()).includes(tag.toLowerCase()));
        const matchesDifficulty = step.difficulty ? video.difficulty === step.difficulty : true;
        return matchesTag && matchesDifficulty;
    }).sort((a, b)=>b.score - a.score).slice(0, limit);
}
}),
"[project]/app/api/pathways/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/video-service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pathways$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pathways.ts [app-route] (ecmascript)");
;
;
;
async function GET() {
    try {
        const videos = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$video$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getVideos"])();
        const pathways = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pathways$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPathwaysWithVideos"])(videos);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pathways
        });
    } catch (error) {
        console.error('[api/pathways] Failed', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message ?? 'Failed to load pathways'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b1de3ecd._.js.map