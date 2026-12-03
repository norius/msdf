export const YOUTUBE_VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

export function youtubeThumbnailUrl(id: string): string {
  if (!YOUTUBE_VIDEO_ID.test(id)) return "";
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
