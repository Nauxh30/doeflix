import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Heart, Save, Trash2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase-server";
import { getCollection } from "@/lib/data";
import { addMemory, deleteCollection, deleteMemory, updateCollection, updateMemory } from "@/app/admin/actions";

export default async function ManageCollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const creatorEmail = process.env.NEXT_PUBLIC_CREATOR_EMAIL;

  if (!user || (creatorEmail && user.email !== creatorEmail)) redirect("/admin");

  const collection = await getCollection(id);
  if (!collection) notFound();

  return (
    <main className="min-h-screen bg-obsidian px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/admin" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm transition hover:bg-white/20"><ArrowLeft className="h-4 w-4" />Dashboard</Link>

        <section className="mt-8 grid gap-6 lg:grid-cols-[420px_1fr]">
          <div className="space-y-6">
            <form action={updateCollection} className="rounded-lg border border-white/10 bg-panel p-5">
              <input type="hidden" name="collection_id" value={collection.collection_id} />
              <input type="hidden" name="cover_image" value={collection.cover_image} />
              <div className="relative mb-5 aspect-video overflow-hidden rounded-lg">
                <Image src={collection.cover_image} alt={collection.title} fill className="object-cover" />
              </div>
              <h1 className="text-2xl font-bold">Edit Collection</h1>
              <div className="mt-5 space-y-4">
                <input name="title" defaultValue={collection.title} required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
                <textarea name="description" defaultValue={collection.description} rows={4} className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
                <label className="block text-sm text-zinc-400">Replace cover</label>
                <input name="cover" type="file" accept="image/*" className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm" />
                <button className="inline-flex w-full items-center justify-center gap-2 rounded bg-netflix px-4 py-3 font-bold transition hover:bg-red-700"><Save className="h-4 w-4" />Update Collection</button>
              </div>
            </form>

            <form action={addMemory} className="rounded-lg border border-white/10 bg-panel p-5">
              <input type="hidden" name="collection_id" value={collection.collection_id} />
              <div className="mb-5 flex items-center gap-2"><Upload className="text-netflix" /><h2 className="text-xl font-bold">Add Memory</h2></div>
              <div className="space-y-4">
                <input name="media" type="file" accept="image/*,video/*" required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm" />
                <textarea name="note" placeholder="This was my favourite picture of you." rows={4} required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
                <input name="location" placeholder="Location optional" className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
                <input name="date" type="date" required className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-netflix" />
                <label className="flex items-center gap-3 rounded border border-white/10 bg-white/5 px-4 py-3 text-sm"><input name="favorite" type="checkbox" className="h-4 w-4 accent-netflix" />Favorite</label>
                <button className="w-full rounded bg-netflix px-4 py-3 font-bold transition hover:bg-red-700">Save Memory</button>
              </div>
            </form>

            <form action={deleteCollection}>
              <input type="hidden" name="collection_id" value={collection.collection_id} />
              <button className="inline-flex w-full items-center justify-center gap-2 rounded border border-red-500/40 bg-red-950/40 px-4 py-3 font-bold text-red-200 transition hover:bg-red-900/60"><Trash2 className="h-4 w-4" />Delete Collection</button>
            </form>
          </div>

          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">Manage</p>
                <h2 className="text-3xl font-bold">{collection.title} memories</h2>
              </div>
              <Link href={`/collections/${collection.collection_id}`} className="rounded bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/20">View page</Link>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              {collection.media.map((memory) => (
                <form key={memory.media_id} action={updateMemory} className="rounded-lg border border-white/10 bg-panel p-4">
                  <input type="hidden" name="collection_id" value={collection.collection_id} />
                  <input type="hidden" name="media_id" value={memory.media_id} />
                  <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
                    {memory.media_type === "video" ? <video src={memory.media_url} controls className="h-full w-full object-cover" /> : <Image src={memory.media_url} alt={memory.note} fill className="object-cover" />}
                    {memory.favorite ? <Heart className="absolute right-3 top-3 h-5 w-5 fill-netflix text-netflix" /> : null}
                  </div>
                  <div className="mt-4 space-y-3">
                    <label className="block text-xs text-zinc-500">Replace media</label>
                    <input name="media" type="file" accept="image/*,video/*" className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 text-sm" />
                    <textarea name="note" defaultValue={memory.note} rows={3} required className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-netflix" />
                    <input name="location" defaultValue={memory.location ?? ""} placeholder="Location optional" className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-netflix" />
                    <input name="date" type="date" defaultValue={memory.date} required className="w-full rounded border border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-netflix" />
                    <label className="flex items-center gap-3 rounded border border-white/10 bg-white/5 px-3 py-2 text-sm"><input name="favorite" type="checkbox" defaultChecked={memory.favorite} className="h-4 w-4 accent-netflix" />Favorite</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="rounded bg-netflix px-4 py-2 font-bold transition hover:bg-red-700">Update</button>
                      <button formAction={deleteMemory} className="rounded bg-white/10 px-4 py-2 font-bold transition hover:bg-white/20">Delete</button>
                    </div>
                  </div>
                </form>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}


