import { SearchX } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { sanityFetch } from "@/sanity/lib/live";
import { NOT_FOUND_PAGE_QUERY } from "@/sanity/lib/queries";
import { getSiteSettings } from "@/sanity/lib/site-settings";

export async function getNotFoundMetadata(): Promise<Metadata> {
  const [{ data }, settings] = await Promise.all([
    sanityFetch({ query: NOT_FOUND_PAGE_QUERY }),
    getSiteSettings(),
  ]);

  return {
    title: {
      absolute: [data?.heading, settings?.name].filter(Boolean).join(" | "),
    },
  };
}

export async function NotFoundMessage() {
  const { data } = await sanityFetch({ query: NOT_FOUND_PAGE_QUERY });

  return (
    <div className="container my-auto">
      <EmptyState icon={SearchX} content={data}>
        <Button asChild className="mt-6">
          <Link href="/">{data?.linkText}</Link>
        </Button>
      </EmptyState>
    </div>
  );
}
