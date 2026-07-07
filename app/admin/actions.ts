"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabaseConfig } from "@/lib/env";
import { createClient } from "@/lib/supabase-server";

async function requireCreator() {
  if (!hasSupabaseConfig()) throw new Error("Supabase is not configured. Add .env.local first.");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const creatorEmail = process.env.NEXT_PUBLIC_CREATOR_EMAIL;

  if (!user || (creatorEmail && user.email !== creatorEmail)) {
    redirect("/admin");
  }

  return supabase;
}

async function uploadFile(file: File, folder: string) {
  const supabase = await requireCreator();
  const extension = file.name.split(".").pop() || "bin";
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("memories").upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("memories").getPublicUrl(path);
  return data.publicUrl;
}

export async function signIn(formData: FormData) {
  if (!hasSupabaseConfig()) throw new Error("Supabase is not configured. Add .env.local first.");

  const supabase = await createClient();
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  await supabase.auth.signInWithPassword({ email, password });
  revalidatePath("/admin");
  redirect("/admin");
}

export async function signOut() {
  if (!hasSupabaseConfig()) redirect("/admin");

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin");
}

export async function createCollection(formData: FormData) {
  const supabase = await requireCreator();
  const cover = formData.get("cover") as File;
  const cover_image = cover?.size ? await uploadFile(cover, "covers") : String(formData.get("coverUrl") || "");

  const { error } = await supabase.from("collections").insert({
    title: String(formData.get("title") || "Untitled"),
    description: String(formData.get("description") || ""),
    cover_image
  });

  if (error) throw error;
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateCollection(formData: FormData) {
  const supabase = await requireCreator();
  const id = String(formData.get("collection_id"));
  const cover = formData.get("cover") as File;
  const cover_image = cover?.size ? await uploadFile(cover, "covers") : String(formData.get("cover_image"));

  const { error } = await supabase.from("collections").update({
    title: String(formData.get("title") || "Untitled"),
    description: String(formData.get("description") || ""),
    cover_image
  }).eq("collection_id", id);

  if (error) throw error;
  revalidatePath("/");
  revalidatePath(`/collections/${id}`);
  revalidatePath("/admin");
}

export async function deleteCollection(formData: FormData) {
  const supabase = await requireCreator();
  const id = String(formData.get("collection_id"));
  const { error } = await supabase.from("collections").delete().eq("collection_id", id);
  if (error) throw error;
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function addMemory(formData: FormData) {
  const supabase = await requireCreator();
  const collection_id = String(formData.get("collection_id"));
  const file = formData.get("media") as File;
  const media_url = await uploadFile(file, `collections/${collection_id}`);
  const media_type = file.type.startsWith("video") ? "video" : "photo";

  const { error } = await supabase.from("media").insert({
    collection_id,
    media_type,
    media_url,
    note: String(formData.get("note") || ""),
    location: String(formData.get("location") || "") || null,
    date: String(formData.get("date") || new Date().toISOString().slice(0, 10)),
    favorite: formData.get("favorite") === "on"
  });

  if (error) throw error;
  revalidatePath(`/collections/${collection_id}`);
  revalidatePath(`/admin/collections/${collection_id}`);
}

export async function updateMemory(formData: FormData) {
  const supabase = await requireCreator();
  const media_id = String(formData.get("media_id"));
  const collection_id = String(formData.get("collection_id"));
  const file = formData.get("media") as File;
  const update: Record<string, string | boolean | null> = {
    note: String(formData.get("note") || ""),
    location: String(formData.get("location") || "") || null,
    date: String(formData.get("date") || new Date().toISOString().slice(0, 10)),
    favorite: formData.get("favorite") === "on"
  };

  if (file?.size) {
    update.media_url = await uploadFile(file, `collections/${collection_id}`);
    update.media_type = file.type.startsWith("video") ? "video" : "photo";
  }

  const { error } = await supabase.from("media").update(update).eq("media_id", media_id);
  if (error) throw error;
  revalidatePath(`/collections/${collection_id}`);
  revalidatePath(`/admin/collections/${collection_id}`);
}

export async function deleteMemory(formData: FormData) {
  const supabase = await requireCreator();
  const media_id = String(formData.get("media_id"));
  const collection_id = String(formData.get("collection_id"));
  const { error } = await supabase.from("media").delete().eq("media_id", media_id);
  if (error) throw error;
  revalidatePath(`/collections/${collection_id}`);
  revalidatePath(`/admin/collections/${collection_id}`);
}