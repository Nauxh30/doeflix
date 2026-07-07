export type Collection = {
  collection_id: string;
  title: string;
  description: string;
  cover_image: string;
  created_at: string;
  updated_at?: string;
  media_count?: number;
  photo_count?: number;
  video_count?: number;
};

export type Memory = {
  media_id: string;
  collection_id: string;
  media_type: "photo" | "video";
  note: string;
  location: string | null;
  date: string;
  favorite: boolean;
  media_url: string;
  created_at: string;
  updated_at?: string;
};

export type CollectionWithMedia = Collection & {
  media: Memory[];
};


