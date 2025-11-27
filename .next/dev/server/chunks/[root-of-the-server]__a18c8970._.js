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
"[project]/app/api/professor/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// app/api/professor/route.ts
__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const CHANNEL_IDENTIFIER = process.env.PROFESSOR_CHANNEL || "Wireless Visionaries";
// you can set this to "UCxxxxx" or "@handle" or the display name. Better to set env var.
const API_KEY = process.env.YOUTUBE_API_KEY;
async function fetchJson(url) {
    const r = await fetch(url);
    return r.ok ? r.json() : {
        error: `HTTP ${r.status}`
    };
}
async function GET() {
    try {
        if (!API_KEY) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Missing YOUTUBE_API_KEY in env"
            }, {
                status: 500
            });
        }
        // Helper: resolve to a real channelId
        let channelId = null;
        let channelTitle = null;
        const ident = (CHANNEL_IDENTIFIER || "").trim();
        // If the identifier looks like a channel id (starts with "UC") use it directly
        if (ident.toUpperCase().startsWith("UC")) {
            channelId = ident;
        } else {
            // If identifier starts with "@", remove @ and search for channel handle/name
            const query = ident.startsWith("@") ? ident.slice(1) : ident;
            // Use the search endpoint to find the channel (type=channel)
            const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(query)}&maxResults=5&key=${API_KEY}`;
            const searchRes = await fetchJson(searchUrl);
            if (searchRes && Array.isArray(searchRes.items) && searchRes.items.length > 0) {
                // pick the best match (first). items[].id.channelId contains the id
                const ch = searchRes.items[0];
                channelId = ch.id?.channelId ?? null;
                channelTitle = ch.snippet?.channelTitle ?? ch.snippet?.title ?? null;
            }
        }
        if (!channelId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                videos: [],
                channelId: null,
                channelTitle,
                note: "Could not resolve channelId for identifier."
            }, {
                status: 200
            });
        }
        // Now fetch videos for the resolved channelId
        const videosUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet,id&channelId=${encodeURIComponent(channelId)}&order=date&maxResults=20&type=video&key=${API_KEY}`;
        const videosRes = await fetchJson(videosUrl);
        if (!videosRes || !Array.isArray(videosRes.items)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                videos: [],
                channelId,
                channelTitle,
                error: videosRes?.error ?? "no items field in response"
            }, {
                status: 200
            });
        }
        const videos = videosRes.items.filter((i)=>i.id && i.id.videoId).map((item)=>({
                id: item.id.videoId,
                title: item.snippet.title,
                thumbnail: item.snippet.thumbnails?.medium?.url ?? item.snippet.thumbnails?.default?.url ?? null,
                publishedAt: item.snippet.publishedAt,
                channelTitle: item.snippet.channelTitle
            }));
        // If channelTitle wasn't set earlier, try to grab from first video
        if (!channelTitle && videos.length > 0) channelTitle = videos[0].channelTitle ?? channelTitle;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            videos,
            channelId,
            channelTitle
        }, {
            status: 200
        });
    } catch (err) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: err.message ?? String(err)
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a18c8970._.js.map