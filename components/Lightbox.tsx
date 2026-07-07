"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { Memory } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function Lightbox({ memories, active, onClose }: { memories: Memory[]; active: number | null; onClose: () => void }) {
  const [index, setIndex] = useState(active ?? 0);

  if (active === null || memories.length === 0) return null;

  const memory = memories[index];
  const previous = () => setIndex((value) => (value - 1 + memories.length) % memories.length);
  const next = () => setIndex((value) => (value + 1) % memories.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur">
      <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 transition hover:bg-white/20"><X /></button>
      <button onClick={previous} aria-label="Previous" className="absolute left-4 top-1/2 rounded-full bg-white/10 p-3 transition hover:bg-white/20"><ChevronLeft /></button>
      <button onClick={next} aria-label="Next" className="absolute right-4 top-1/2 rounded-full bg-white/10 p-3 transition hover:bg-white/20"><ChevronRight /></button>
      <div className="grid max-h-[90vh] w-full max-w-6xl gap-5 lg:grid-cols-[1fr_360px]">
        <div className="relative min-h-[45vh] overflow-hidden rounded-lg bg-panel lg:min-h-[80vh]">
          {memory.media_type === "video" ? (
            <video src={memory.media_url} controls autoPlay className="h-full w-full object-contain" />
          ) : (
            <Image src={memory.media_url} alt={memory.note || "Memory"} fill className="object-contain" />
          )}
        </div>
        <aside className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.25em] text-netflix">Memory {index + 1} of {memories.length}</p>
          <p className="mt-5 text-2xl font-semibold leading-snug">{memory.note}</p>
          <div className="mt-6 space-y-3 text-sm text-zinc-300">
            <p>{formatDate(memory.date)}</p>
            {memory.location ? <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-netflix" />{memory.location}</p> : null}
            {memory.favorite ? <p className="text-netflix">Favorite memory</p> : null}
          </div>
        </aside>
      </div>
    </div>
  );
}


