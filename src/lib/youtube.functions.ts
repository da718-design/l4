import { createServerFn } from "@tanstack/react-start";

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  duration: number; // seconds
  isShort: boolean;
}

export interface ChannelVideos {
  long: YouTubeVideo[];
  short: YouTubeVideo[];
  error: string | null;
}

const CHANNEL_ID = "UCSrnmu3W6YXWU_85DKT5arg";
// Uploads playlist id = channel id with the 2nd char switched to "U".
const UPLOADS_PLAYLIST = "UU" + CHANNEL_ID.slice(2);
const SHORT_MAX_SECONDS = 180;

function parseISODuration(iso: string): number {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  const [, h, min, s] = m;
  return (Number(h) || 0) * 3600 + (Number(min) || 0) * 60 + (Number(s) || 0);
}

function pickThumb(thumbs: Record<string, { url: string }> | undefined): string {
  if (!thumbs) return "";
  return (
    thumbs.maxres?.url ||
    thumbs.standard?.url ||
    thumbs.high?.url ||
    thumbs.medium?.url ||
    thumbs.default?.url ||
    ""
  );
}

export const getChannelVideos = createServerFn({ method: "GET" }).handler(
  async (): Promise<ChannelVideos> => {
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      return { long: [], short: [], error: "missing_api_key" };
    }

    try {
      // 1. Collect uploaded video ids (paginate up to ~200).
      const ids: string[] = [];
      let pageToken = "";
      for (let page = 0; page < 4; page++) {
        const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
        url.searchParams.set("part", "contentDetails");
        url.searchParams.set("maxResults", "50");
        url.searchParams.set("playlistId", UPLOADS_PLAYLIST);
        url.searchParams.set("key", apiKey);
        if (pageToken) url.searchParams.set("pageToken", pageToken);

        const res = await fetch(url);
        if (!res.ok) {
          const body = await res.text();
          console.error(`YouTube playlistItems failed [${res.status}]: ${body}`);
          return { long: [], short: [], error: "youtube_api_error" };
        }
        const data = (await res.json()) as {
          items?: { contentDetails?: { videoId?: string } }[];
          nextPageToken?: string;
        };
        for (const it of data.items ?? []) {
          const vid = it.contentDetails?.videoId;
          if (vid) ids.push(vid);
        }
        if (!data.nextPageToken) break;
        pageToken = data.nextPageToken;
      }

      if (ids.length === 0) return { long: [], short: [], error: null };

      // 2. Fetch details in batches of 50.
      const videos: YouTubeVideo[] = [];
      for (let i = 0; i < ids.length; i += 50) {
        const batch = ids.slice(i, i + 50);
        const url = new URL("https://www.googleapis.com/youtube/v3/videos");
        url.searchParams.set("part", "snippet,contentDetails");
        url.searchParams.set("id", batch.join(","));
        url.searchParams.set("key", apiKey);

        const res = await fetch(url);
        if (!res.ok) {
          const body = await res.text();
          console.error(`YouTube videos failed [${res.status}]: ${body}`);
          return { long: [], short: [], error: "youtube_api_error" };
        }
        const data = (await res.json()) as {
          items?: {
            id: string;
            snippet?: {
              title?: string;
              description?: string;
              publishedAt?: string;
              thumbnails?: Record<string, { url: string }>;
            };
            contentDetails?: { duration?: string };
          }[];
        };
        for (const it of data.items ?? []) {
          const duration = parseISODuration(it.contentDetails?.duration ?? "PT0S");
          videos.push({
            id: it.id,
            title: it.snippet?.title ?? "Untitled",
            description: it.snippet?.description?.slice(0, 200) ?? "",
            publishedAt: it.snippet?.publishedAt ?? "",
            thumbnail: pickThumb(it.snippet?.thumbnails),
            duration,
            isShort: duration > 0 && duration <= SHORT_MAX_SECONDS,
          });
        }
      }

      videos.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

      return {
        long: videos.filter((v) => !v.isShort),
        short: videos.filter((v) => v.isShort),
        error: null,
      };
    } catch (err) {
      console.error("getChannelVideos failed", err);
      return { long: [], short: [], error: "youtube_api_error" };
    }
  },
);
