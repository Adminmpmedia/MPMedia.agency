import HomeClient from "@/components/HomeClient";
import { listCreators } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const creators = await listCreators(false);
  return <HomeClient initialCreators={creators} />;
}
