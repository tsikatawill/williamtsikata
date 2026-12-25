import type { Metadata } from "next";

import type { Seo } from "@/sanity.types";
import { getSiteSettings } from "@/sanity/lib/site-settings";

export async function getPageMetadata(
  seo: Pick<Seo, "title" | "description"> | undefined,
): Promise<Metadata> {
  if (!seo) return {};

  const settings = await getSiteSettings();

  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: settings ? `${seo.title} | ${settings.name}` : seo.title,
      description: seo.description,
    },
  };
}
