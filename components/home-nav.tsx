"use client";

import type { SITE_SETTINGS_QUERYResult } from "@/sanity.types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

type Labels = NonNullable<SITE_SETTINGS_QUERYResult>["navigation"];

export const HomeNav = ({ labels }: { labels: Labels }) => {
  const navItems = [
    { label: labels.projects, href: "/" },
    { label: labels.blog, href: "/blog" },
    { label: labels.contact, href: "/contact" },
  ];
  const pathname = usePathname();

  return (
    <Tabs className="mt-4">
      <TabsList>
        {navItems.map((item) => (
          <TabsTrigger
            key={item.href}
            value={item.href}
            data-state={pathname === item.href ? "active" : "inactive"}
            asChild
          >
            <Link href={item.href}>{item.label}</Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
