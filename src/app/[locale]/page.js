import HomeComponent from "@/components/home/Home";
import { getData } from "@/libs/getData";

// SSR dynamic metadata
export async function generateMetadata() {
  const { data } = await getData({ url: `/home?lang=english` });

  return {
    title: data?.meta.meta_site_title || "Trueties Dating",
    description: data?.meta.meta_description || "Find your soulmate today.",
    keywords: data?.meta.meta_keywords || "",
    icons: {
      icon: data?.meta.meta_site_favicon,
      apple: data?.meta.meta_site_favicon,
    }
  };
}

export default async function HomePage() {
  const { data } = await getData({ url: `/home?lang=english` });

  return <HomeComponent homData={data} />;
}
