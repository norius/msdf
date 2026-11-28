import { createServerFn } from "@tanstack/react-start";

export interface YouTubeVideo {
  id: string;
  title: string;
  link: string;
  published: string;
  thumbnail: string;
}

export const YOUTUBE_CHANNEL_ID = "UCpF3h3pQOyZbIOno0TmsoRw";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@marcostra7236";

const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const UPSTREAM_TIMEOUT_MS = 4000;

export function isValidYouTubeVideoId(id: string | null | undefined): id is string {
  return typeof id === "string" && YOUTUBE_VIDEO_ID_PATTERN.test(id);
}

export function getLocalThumbnailUrl(id: string): string {
  return `/api/thumbnail?id=${encodeURIComponent(id)}`;
}

export const FALLBACK_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: "zVHjE1y5ekY",
    title: "Masterclass Alessio Di Ponzio - MS Dance Factory",
    link: "https://www.youtube.com/watch?v=zVHjE1y5ekY",
    published: "2026-09-19T14:29:55+00:00",
    thumbnail: getLocalThumbnailUrl("zVHjE1y5ekY"),
  },
  {
    id: "HYxP7eMio8o",
    title:
      "River (King Kavalier Remix) - Bishop Briggs | Heels Class by Emy Codebo’ | MS Dance Factory",
    link: "https://www.youtube.com/watch?v=HYxP7eMio8o",
    published: "2026-06-09T05:31:20+00:00",
    thumbnail: getLocalThumbnailUrl("HYxP7eMio8o"),
  },
  {
    id: "6tHuokkec6w",
    title: "CAFè CON RON - Bad Bunny | Baby Latin Class by Eliana | MS Dance Factory",
    link: "https://www.youtube.com/watch?v=6tHuokkec6w",
    published: "2026-06-03T11:55:12+00:00",
    thumbnail: getLocalThumbnailUrl("6tHuokkec6w"),
  },
  {
    id: "jwx_V2f6CCg",
    title: "Mi Refe - Beèle, Ovy On The Drums | Reggaeton Heels by Marco Stra | MS Dance Factory",
    link: "https://www.youtube.com/watch?v=jwx_V2f6CCg",
    published: "2026-05-19T16:11:24+00:00",
    thumbnail: getLocalThumbnailUrl("jwx_V2f6CCg"),
  },
  {
    id: "b7PI__v7nms",
    title: "TSIV - Darabukka | Vogueing Class by Spedix | MS Dance Factory",
    link: "https://www.youtube.com/watch?v=b7PI__v7nms",
    published: "2026-05-05T11:43:21+00:00",
    thumbnail: getLocalThumbnailUrl("b7PI__v7nms"),
  },
  {
    id: "bulPTzrN5yQ",
    title:
      "Smooth - Les Twins Remix, La Gabi | Stiletto Heels Class by Sofia Ventrella | MS Dance Factory",
    link: "https://www.youtube.com/watch?v=bulPTzrN5yQ",
    published: "2026-04-23T11:36:09+00:00",
    thumbnail: getLocalThumbnailUrl("bulPTzrN5yQ"),
  },
];

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

export function parseYouTubeXml(xml: string): YouTubeVideo[] {
  const videos: YouTubeVideo[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match: RegExpExecArray | null;

  while ((match = entryRegex.exec(xml)) !== null) {
    const block = match[1];
    if (!block) continue;
    const id = block.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1]?.trim() || "";
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "";
    const published = block.match(/<published>(.*?)<\/published>/)?.[1] || "";

    if (isValidYouTubeVideoId(id)) {
      videos.push({
        id,
        title: decodeHtmlEntities(rawTitle.replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")),
        published,
        thumbnail: getLocalThumbnailUrl(id),
        link: `https://www.youtube.com/watch?v=${id}`,
      });
    }
  }

  return videos;
}

export async function fetchYouTubeThumbnailResponse(
  id: string | null | undefined,
  fetchFn: typeof fetch = fetch,
): Promise<Response> {
  if (!isValidYouTubeVideoId(id)) {
    return new Response("Invalid video ID", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetchFn(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, {
      signal: controller.signal,
    });

    if (!upstream.ok) {
      return new Response("Thumbnail not available", {
        status: upstream.status === 404 ? 404 : 502,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    const contentType = upstream.headers.get("content-type");
    if (!contentType || !contentType.startsWith("image/")) {
      return new Response("Invalid upstream content type", {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    const buffer = await upstream.arrayBuffer();
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Unable to fetch thumbnail", {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export const getYouTubeVideos = createServerFn({ method: "GET" }).handler(
  async (): Promise<YouTubeVideo[]> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
      const res = await fetch(
        `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
        {
          signal: controller.signal,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
            Accept: "application/atom+xml,application/xml,text/xml;q=0.9,*/*;q=0.8",
          },
        },
      );
      if (!res.ok) {
        console.warn(`[YouTube RSS] HTTP ${res.status}: using fallback videos`);
        return FALLBACK_YOUTUBE_VIDEOS;
      }

      const xml = await res.text();
      const parsed = parseYouTubeXml(xml);

      if (parsed.length === 0) {
        return FALLBACK_YOUTUBE_VIDEOS;
      }

      return parsed;
    } catch (err) {
      console.warn("[YouTube RSS] Fetch error, using fallback list:", err);
      return FALLBACK_YOUTUBE_VIDEOS;
    } finally {
      clearTimeout(timeoutId);
    }
  },
);
