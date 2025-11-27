// app/api/professor/route.ts
import { NextResponse } from "next/server";

const CHANNEL_IDENTIFIER = process.env.PROFESSOR_CHANNEL || "Wireless Visionaries"; 
// you can set this to "UCxxxxx" or "@handle" or the display name. Better to set env var.
const API_KEY = process.env.YOUTUBE_API_KEY;

async function fetchJson(url: string) {
  const r = await fetch(url);
  return r.ok ? r.json() : { error: `HTTP ${r.status}` };
}

export async function GET() {
  try {
    if (!API_KEY) {
      return NextResponse.json({ error: "Missing YOUTUBE_API_KEY in env" }, { status: 500 });
    }

    // Helper: resolve to a real channelId
    let channelId: string | null = null;
    let channelTitle: string | null = null;

    const ident = (CHANNEL_IDENTIFIER || "").trim();

    // If the identifier looks like a channel id (starts with "UC") use it directly
    if (ident.toUpperCase().startsWith("UC")) {
      channelId = ident;
    } else {
      // If identifier starts with "@", remove @ and search for channel handle/name
      const query = ident.startsWith("@") ? ident.slice(1) : ident;

      // Use the search endpoint to find the channel (type=channel)
      const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(
        query
      )}&maxResults=5&key=${API_KEY}`;

      const searchRes: any = await fetchJson(searchUrl);
      if (searchRes && Array.isArray(searchRes.items) && searchRes.items.length > 0) {
        // pick the best match (first). items[].id.channelId contains the id
        const ch = searchRes.items[0];
        channelId = ch.id?.channelId ?? null;
        channelTitle = ch.snippet?.channelTitle ?? ch.snippet?.title ?? null;
      }
    }

    if (!channelId) {
      return NextResponse.json(
        { videos: [], channelId: null, channelTitle, note: "Could not resolve channelId for identifier." },
        { status: 200 }
      );
    }

    // Now fetch videos for the resolved channelId
    const videosUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet,id&channelId=${encodeURIComponent(
      channelId
    )}&order=date&maxResults=20&type=video&key=${API_KEY}`;

    const videosRes: any = await fetchJson(videosUrl);

    if (!videosRes || !Array.isArray(videosRes.items)) {
      return NextResponse.json(
        { videos: [], channelId, channelTitle, error: videosRes?.error ?? "no items field in response" },
        { status: 200 }
      );
    }

    const videos = videosRes.items
      .filter((i: any) => i.id && i.id.videoId)
      .map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.medium?.url ?? item.snippet.thumbnails?.default?.url ?? null,
        publishedAt: item.snippet.publishedAt,
        channelTitle: item.snippet.channelTitle,
      }));

    // If channelTitle wasn't set earlier, try to grab from first video
    if (!channelTitle && videos.length > 0) channelTitle = videos[0].channelTitle ?? channelTitle;

    return NextResponse.json({ videos, channelId, channelTitle }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? String(err) }, { status: 500 });
  }
}
