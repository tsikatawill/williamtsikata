"use client";

import type { SITE_SETTINGS_QUERYResult } from "@/sanity.types";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

type Labels = NonNullable<SITE_SETTINGS_QUERYResult>["navigation"];

export const HomeNav = ({ labels }: { labels: Labels }) => {
  const navItems = [
    { label: labels.projects, href: "/" },
    { label: labels.blog, href: "/blog" },
    { label: labels.contact, href: "/contact" },
  ];
  // Not usePathname: on Vercel it doesn't match "/" when the home page is
  // re-rendered in the background, which leaves no tab highlighted.
  const segment = useSelectedLayoutSegment();

  return (
    <Tabs className="mt-4" value={`/${segment ?? ""}`}>
      <TabsList>
        {navItems.map((item) => (
          <TabsTrigger key={item.href} value={item.href} asChild>
            <Link href={item.href}>{item.label}</Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
