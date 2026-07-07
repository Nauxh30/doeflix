"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Camera, Clapperboard } from "lucide-react";
import { motion } from "framer-motion";
import type { Collection } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <motion.div whileHover={{ y: -8, scale: 1.03 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="min-w-[240px] max-w-[280px] flex-1">
      <Link href={`/collections/${collection.collection_id}`} className="group block overflow-hidden rounded-lg bg-panel shadow-2xl ring-1 ring-white/10">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={collection.cover_image} alt={collection.title} fill className="object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-lg font-bold">? {collection.title}</p>
          </div>
        </div>
        <div className="space-y-3 p-4 text-sm text-zinc-300">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><Camera className="h-4 w-4 text-netflix" />{collection.photo_count ?? 0}</span>
            <span className="flex items-center gap-1"><Clapperboard className="h-4 w-4 text-netflix" />{collection.video_count ?? 0}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500"><CalendarDays className="h-4 w-4" />{formatDate(collection.created_at)}</div>
        </div>
      </Link>
    </motion.div>
  );
}


