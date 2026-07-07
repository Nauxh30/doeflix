"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, MapPin, Play } from "lucide-react";
import { motion } from "framer-motion";
import type { Memory } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Lightbox } from "@/components/Lightbox";

export function CollectionGallery({ memories }: { memories: Memory[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="masonry">
        {memories.map((memory, index) => (
          <motion.button
            key={memory.media_id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={() => setActive(index)}
            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg bg-panel text-left ring-1 ring-white/10 transition hover:ring-netflix/70"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {memory.media_type === "video" ? (
                <video src={memory.media_url} muted playsInline className="h-full w-full object-cover" />
              ) : (
                <Image src={memory.media_url} alt={memory.note || "Memory"} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 hover:scale-105" />
              )}
              {memory.media_type === "video" ? <div className="absolute inset-0 grid place-items-center bg-black/20"><span className="rounded-full bg-netflix p-3"><Play className="h-6 w-6 fill-white" /></span></div> : null}
              {memory.favorite ? <Heart className="absolute right-3 top-3 h-5 w-5 fill-netflix text-netflix" /> : null}
            </div>
            <div className="space-y-3 p-4">
              <p className="text-sm leading-relaxed text-zinc-100">{memory.note}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span>{formatDate(memory.date)}</span>
                {memory.location ? <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{memory.location}</span> : null}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
      <Lightbox key={active ?? "closed"} memories={memories} active={active} onClose={() => setActive(null)} />
    </>
  );
}


