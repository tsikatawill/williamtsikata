import { Footer } from "@/components/footer";
import { SanityLive } from "@/sanity/lib/live";
import { getSiteSettings } from "@/sanity/lib/site-settings";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  if (!settings) return {};

  const { name, seo, xHandle } = settings;

  return {
    title: { default: seo.title, template: `%s | ${name}` },
    description: seo.description,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: name,
      title: seo.title,
      description: seo.description,
    },
    twitter: {
      card: "summary_large_image",
      creator: xHandle ?? undefined,
      title: seo.title,
      description: seo.description,
    },
  };
}

// The header is added by PageContent, so that 404 pages can leave it out.
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-svh flex-col">
      {children}
      <Footer />
      <SanityLive />
    </div>
  );
}
