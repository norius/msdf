import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({ handler: (handler: unknown) => handler }),
}));

import { FALLBACK_YOUTUBE_VIDEOS, getYouTubeVideos, parseYouTubeXml } from "./youtube";

const entry = (title = "Dance &amp; Music") => `
  <entry>
    <yt:videoId>zVHjE1y5ekY</yt:videoId>
    <title>${title}</title>
    <published>2026-09-19T14:29:55+00:00</published>
  </entry>`;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("YouTube feed parser", () => {
  it("decodes titles and generates safe default links", () => {
    expect(parseYouTubeXml(entry())).toEqual([
      {
        id: "zVHjE1y5ekY",
        title: "Dance & Music",
        published: "2026-09-19T14:29:55+00:00",
        thumbnail: "https://i.ytimg.com/vi/zVHjE1y5ekY/hqdefault.jpg",
        link: "https://www.youtube.com/watch?v=zVHjE1y5ekY",
      },
    ]);
  });

  it("accepts multiline CDATA titles", () => {
    expect(parseYouTubeXml(entry("<![CDATA[Dance\nClass]]>"))[0]?.title).toBe("Dance\nClass");
  });

  it("ignores upstream thumbnail URLs and rejects malformed video IDs", () => {
    const xml = entry().replace(
      "</entry>",
      '<media:thumbnail url="https://tracker.example/image" /></entry>',
    );
    expect(parseYouTubeXml(xml)[0]?.thumbnail).toBe(
      "https://i.ytimg.com/vi/zVHjE1y5ekY/hqdefault.jpg",
    );
    expect(parseYouTubeXml(entry().replace("zVHjE1y5ekY", "../tracking"))).toEqual([]);
    expect(
      FALLBACK_YOUTUBE_VIDEOS.every((video) =>
        video.thumbnail.startsWith("https://i.ytimg.com/vi/"),
      ),
    ).toBe(true);
  });

  it.each(["", "<feed />", "<entry><title>No video ID</title></entry>"])(
    "ignores empty or incomplete feeds: %s",
    (xml) => expect(parseYouTubeXml(xml)).toEqual([]),
  );
});

describe("YouTube fetch", () => {
  it("returns parsed upstream videos", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(entry())));
    expect(await getYouTubeVideos()).toEqual(parseYouTubeXml(entry()));
  });

  it("falls back after HTTP errors and clears the timer", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 503 })));
    expect(await getYouTubeVideos()).toEqual(FALLBACK_YOUTUBE_VIDEOS);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("falls back on empty feeds", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("<feed />")));
    expect(await getYouTubeVideos()).toEqual(FALLBACK_YOUTUBE_VIDEOS);
  });

  it("cleans up the timer after a network failure", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));
    expect(await getYouTubeVideos()).toEqual(FALLBACK_YOUTUBE_VIDEOS);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("keeps the timeout active while reading the response body", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_url: string, options: RequestInit) => ({
        ok: true,
        text: () =>
          new Promise<string>((_resolve, reject) => {
            options.signal?.addEventListener("abort", () => reject(new Error("Aborted")), {
              once: true,
            });
          }),
      })),
    );
    const result = getYouTubeVideos();
    await vi.advanceTimersByTimeAsync(4000);
    expect(await result).toEqual(FALLBACK_YOUTUBE_VIDEOS);
    expect(vi.getTimerCount()).toBe(0);
  });
});
