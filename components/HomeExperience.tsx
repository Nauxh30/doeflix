"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { Collection } from "@/lib/types";
import { NavBar } from "@/components/NavBar";
import { CollectionCard } from "@/components/CollectionCard";

export function HomeExperience({ collections }: { collections: Collection[] }) {
  const [search, setSearch] = useState("");
  const featured = collections[0];
  const filtered = useMemo(
    () => collections.filter((collection) => collection.title.toLowerCase().includes(search.toLowerCase())),
    [collections, search]
  );

  return (
    <main className="min-h-screen bg-obsidian">
      <NavBar search={search} onSearch={setSearch} />
      <section className="relative min-h-[78vh] overflow-hidden pt-28">
        {featured ? (
          <>
            <Image src={featured.cover_image} alt={featured.title} fill priority className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50" />
            <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 mx-auto flex max-w-7xl flex-col justify-end px-4 pb-20 pt-36 sm:px-6 lg:px-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-netflix">Featured Memory</p>
              <h1 className="max-w-3xl text-5xl font-black sm:text-7xl">{featured.title}</h1>
              <p className="mt-5 max-w-2xl text-lg text-zinc-200">{featured.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/collections/${featured.collection_id}`} className="inline-flex items-center gap-2 rounded bg-netflix px-6 py-3 font-bold text-white shadow-glow transition hover:bg-red-700"><Play className="h-5 w-5 fill-white" />Start Watching Memories</Link>
                <Link href="/admin" className="inline-flex items-center gap-2 rounded bg-white/15 px-6 py-3 font-bold text-white backdrop-blur transition hover:bg-white/25"><Plus className="h-5 w-5" />Add Collection</Link>
              </div>
            </motion.div>
          </>
        ) : (
          <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
            <h1 className="text-5xl font-black text-netflix">DoeFlix</h1>
            <p className="mt-4 text-zinc-300">Create your first collection to begin the memory library.</p>
            <Link href="/admin" className="mt-8 rounded bg-netflix px-6 py-3 font-bold">Open Dashboard</Link>
          </div>
        )}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-2xl font-bold">Collections</h2>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-6">
          {filtered.map((collection) => <CollectionCard key={collection.collection_id} collection={collection} />)}
        </div>
      </section>
    </main>
  );
}


