import { HomeNav } from "@/components/home-nav";
import { PageContent } from "@/components/page-content";
import { getSiteSettings } from "@/sanity/lib/site-settings";
import React from "react";

export default async function MainNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <PageContent>
      {settings && <HomeNav labels={settings.navigation} />}
      {children}
    </PageContent>
  );
}
