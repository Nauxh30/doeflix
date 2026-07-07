import { HomeExperience } from "@/components/HomeExperience";
import { getCollections } from "@/lib/data";

export default async function Home() {
  const collections = await getCollections();
  return <HomeExperience collections={collections} />;
}


