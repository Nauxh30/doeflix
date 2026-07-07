import { createClient } from "@/lib/supabase-server";
import { hasSupabaseConfig } from "@/lib/env";
import { mediaCounts } from "@/lib/utils";
import type { Collection, CollectionWithMedia, Memory } from "@/lib/types";

export async function getCollections(): Promise<Collection[]> {
  if (!hasSupabaseConfig()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("collections")
    .select("*, media(media_type)")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((collection) => ({
    ...collection,
    ...mediaCounts(collection.media)
  }));
}

export async function getCollection(id: string): Promise<CollectionWithMedia | null> {
  if (!hasSupabaseConfig()) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("collections")
    .select("*, media(*)")
    .eq("collection_id", id)
    .order("date", { referencedTable: "media", ascending: false })
    .single();

  if (error) return null;

  return {
    ...data,
    media: (data.media ?? []) as Memory[],
    ...mediaCounts(data.media)
  };
}