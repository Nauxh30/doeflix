import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Play } from "lucide-react";
import { CollectionGallery } from "@/components/CollectionGallery";
import { getCollection } from "@/lib/data";

export default async function CollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const collection = await getCollection(id);

  if (!collection) notFound();

  return (
    <main className="min-h-screen bg-obsidian">
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <Image src={collection.cover_image} alt={collection.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-black/60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur transition hover:bg-white/20"><ArrowLeft className="h-4 w-4" />Home</Link>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-netflix">?? {collection.title}</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black sm:text-7xl">{collection.title}</h1>
          <p className="mt-5 max-w-2xl text-xl text-zinc-200">{collection.description || "The hills may fade into the distance, but these moments never will."}</p>
          <a href="#gallery" className="mt-8 inline-flex items-center gap-2 rounded bg-netflix px-6 py-3 font-bold shadow-glow transition hover:bg-red-700"><Play className="h-5 w-5 fill-white" />Start Watching Memories</a>
        </div>
      </section>
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">Gallery</p>
            <h2 className="text-3xl font-bold">All memories</h2>
          </div>
          <p className="text-sm text-zinc-400">{collection.media.length} memories</p>
        </div>
        {collection.media.length ? <CollectionGallery memories={collection.media} /> : <p className="rounded-lg border border-white/10 bg-white/5 p-8 text-zinc-300">No memories yet.</p>}
      </section>
    </main>
  );
}


