import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
}

export function mediaCounts(media?: { media_type: "photo" | "video" }[]) {
  const photo_count = media?.filter((item) => item.media_type === "photo").length ?? 0;
  const video_count = media?.filter((item) => item.media_type === "video").length ?? 0;
  return { photo_count, video_count, media_count: photo_count + video_count };
}


