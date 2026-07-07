import Image from "next/image";
import Link from "next/link";
import { Plus, Settings } from "lucide-react";
import { createClient } from "@/lib/supabase-server";
import { hasSupabaseConfig } from "@/lib/env";
import { getCollections } from "@/lib/data";
import { createCollection, signIn, signOut } from "@/app/admin/actions";

export default async function AdminPage() {
  if (!hasSupabaseConfig()) {
    return (
      <main className="grid min-h-screen place-items-center bg-obsidian px-4">
        <div className="w-full max-w-xl rounded-lg border border-white/10 bg-panel/80 p-6 shadow-2xl backdrop-blur-xl">
          <Link href="/" className="text-3xl font-black text-netflix">DoeFlix</Link>
          <h1 className="mt-8 text-2xl font-bold">Supabase setup needed</h1>
          <p className="mt-3 text-zinc-400">Copy .env.example to .env.local, add your Supabase URL, anon key, and creator email, then restart the dev server.</p>
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const creatorEmail = process.env.NEXT_PUBLIC_CREATOR_EMAIL;
  const isCreator = Boolean(user && (!creatorEmail || user.email === creatorEmail));

  if (!isCreator) {
    return (
      <main className="grid min-h-screen place-items-center bg-obsidian px-4">
        <form action={signIn} className="w-full max-w-md rounded-lg border border-white/10 bg-panel/80 p-6 shadow-2xl backdrop-blur-xl">
          <Link href="/" className="text-3xl font-black text-netflix">DoeFlix</Link>
          <h1 className="mt-8 text-2xl font-bold">Creator login</h1>
          <p className="mt-2 text-sm text-zinc-400">Only the configured creator can upload and edit memories.</p>
          <div className="mt-6 space-y-4">
            <input name="email" type="email" placeholder="Email" required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
            <input name="password" type="password" placeholder="Password" required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
            <button className="w-full rounded bg-netflix px-4 py-3 font-bold transition hover:bg-red-700">Sign in</button>
          </div>
        </form>
      </main>
    );
  }

  const collections = await getCollections();

  return (
    <main className="min-h-screen bg-obsidian px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-3xl font-black text-netflix">DoeFlix</Link>
            <h1 className="mt-3 text-3xl font-bold">Creator Dashboard</h1>
          </div>
          <form action={signOut}><button className="rounded bg-white/10 px-4 py-2 font-semibold transition hover:bg-white/20">Sign out</button></form>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-[380px_1fr]">
          <form action={createCollection} className="h-fit rounded-lg border border-white/10 bg-panel p-5">
            <div className="mb-5 flex items-center gap-2"><Plus className="text-netflix" /><h2 className="text-xl font-bold">Create Collection</h2></div>
            <div className="space-y-4">
              <input name="title" placeholder="Ooty" required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
              <textarea name="description" placeholder="Our unforgettable trip to Ooty." rows={4} className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
              <input name="cover" type="file" accept="image/*" required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm" />
              <button className="w-full rounded bg-netflix px-4 py-3 font-bold transition hover:bg-red-700">Save Collection</button>
            </div>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {collections.map((collection) => (
              <Link key={collection.collection_id} href={`/admin/collections/${collection.collection_id}`} className="group overflow-hidden rounded-lg border border-white/10 bg-panel transition hover:border-netflix/70">
                <div className="relative aspect-video overflow-hidden">
                  <Image src={collection.cover_image} alt={collection.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-bold">{collection.title}</h3><Settings className="h-4 w-4 text-zinc-400" /></div>
                  <p className="mt-2 line-clamp-2 text-sm text-zinc-400">{collection.description}</p>
                  <p className="mt-4 text-xs text-zinc-500">{collection.photo_count ?? 0} photos - {collection.video_count ?? 0} videos</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}