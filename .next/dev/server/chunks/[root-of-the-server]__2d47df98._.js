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
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/lib/notes.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createNote",
    ()=>createNote,
    "deleteNote",
    ()=>deleteNote,
    "getNotes",
    ()=>getNotes,
    "updateNote",
    ()=>updateNote
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
;
;
const NOTES_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'notes.json');
async function readStore() {
    try {
        const file = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(NOTES_FILE, 'utf-8');
        return JSON.parse(file);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeStore({
                videoNotes: [],
                topicNotes: []
            });
            return {
                videoNotes: [],
                topicNotes: []
            };
        }
        throw error;
    }
}
async function writeStore(store) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(NOTES_FILE), {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(NOTES_FILE, JSON.stringify(store, null, 2));
}
async function getNotes(params = {}) {
    const store = await readStore();
    const { videoId, topic } = params;
    if (videoId) {
        return store.videoNotes.filter((note)=>note.videoId === videoId);
    }
    if (topic) {
        return store.topicNotes.filter((note)=>note.topic === topic);
    }
    return [
        ...store.videoNotes,
        ...store.topicNotes
    ];
}
async function createNote(input) {
    const now = new Date().toISOString();
    const note = input.type === 'video' ? {
        id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomUUID"])(),
        type: 'video',
        videoId: input.videoId,
        title: input.title ?? 'Untitled note',
        content: input.content,
        createdAt: now,
        updatedAt: now
    } : {
        id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomUUID"])(),
        type: 'topic',
        topic: input.topic,
        title: input.title ?? 'Untitled note',
        content: input.content,
        createdAt: now,
        updatedAt: now
    };
    const store = await readStore();
    if (note.type === 'video') {
        if (!note.videoId) throw new Error('videoId is required for video notes');
        store.videoNotes.unshift(note);
    } else {
        if (!note.topic) throw new Error('topic is required for topic notes');
        store.topicNotes.unshift(note);
    }
    await writeStore(store);
    return note;
}
async function updateNote(id, content) {
    const store = await readStore();
    const collections = [
        store.videoNotes,
        store.topicNotes
    ];
    for (const collection of collections){
        const idx = collection.findIndex((note)=>note.id === id);
        if (idx !== -1) {
            const note = collection[idx];
            const updated = {
                ...note,
                title: content.title ?? note.title,
                content: content.content ?? note.content,
                updatedAt: new Date().toISOString()
            };
            collection[idx] = updated;
            await writeStore(store);
            return updated;
        }
    }
    return null;
}
async function deleteNote(id) {
    const store = await readStore();
    const originalLength = store.videoNotes.length + store.topicNotes.length;
    store.videoNotes = store.videoNotes.filter((note)=>note.id !== id);
    store.topicNotes = store.topicNotes.filter((note)=>note.id !== id);
    const newLength = store.videoNotes.length + store.topicNotes.length;
    if (newLength === originalLength) {
        return false;
    }
    await writeStore(store);
    return true;
}
}),
"[project]/app/api/notes/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notes$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/notes.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const videoId = searchParams.get('videoId') ?? undefined;
        const topic = searchParams.get('topic') ?? undefined;
        const notes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notes$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNotes"])({
            videoId,
            topic
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            notes
        });
    } catch (error) {
        console.error('[api/notes] error', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to load notes'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const payload = await request.json();
        if (!payload?.content || !payload?.type) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing note content'
            }, {
                status: 400
            });
        }
        if (payload.type === 'video' && !payload.videoId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'videoId is required for video notes'
            }, {
                status: 400
            });
        }
        if (payload.type === 'topic' && !payload.topic) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'topic is required for topic notes'
            }, {
                status: 400
            });
        }
        const note = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$notes$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createNote"])({
            type: payload.type,
            videoId: payload.videoId,
            topic: payload.topic,
            title: payload.title,
            content: payload.content
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            note
        }, {
            status: 201
        });
    } catch (error) {
        console.error('[api/notes] error', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to create note'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2d47df98._.js.map