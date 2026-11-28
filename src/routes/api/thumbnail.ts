import { createFileRoute } from "@tanstack/react-router";
import { fetchYouTubeThumbnailResponse } from "@/lib/youtube";

export const Route = createFileRoute("/api/thumbnail")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        return fetchYouTubeThumbnailResponse(url.searchParams.get("id"));
      },
    },
  },
});
