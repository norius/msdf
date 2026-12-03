import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { YouTubeSection } from "./YouTubeSection";
import { FALLBACK_YOUTUBE_VIDEOS } from "@/lib/youtube";

describe("privacy-safe video cards", () => {
  it("server-renders no thumbnails before consent and keeps external playback links", () => {
    const html = renderToStaticMarkup(<YouTubeSection videos={FALLBACK_YOUTUBE_VIDEOS} />);
    expect(html).not.toContain("<iframe");
    expect(html).not.toMatch(/src="https?:/);
    expect(html).not.toContain("ytimg.com");
    expect(html).not.toContain("<img");
    expect(html).toContain("Anteprima bloccata senza consenso YouTube");
    expect(html).toContain('href="https://www.youtube.com/watch?v=zVHjE1y5ekY"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("solo quando scegli di guardarli");
  });

  it("does not render third-party image URLs even if video metadata supplies one", () => {
    const html = renderToStaticMarkup(
      <YouTubeSection
        videos={[
          { ...FALLBACK_YOUTUBE_VIDEOS[0]!, thumbnail: "https://tracker.example/preview.jpg" },
        ]}
      />,
    );
    expect(html).not.toContain("tracker.example");
    expect(html).not.toContain("<img");
  });
});
