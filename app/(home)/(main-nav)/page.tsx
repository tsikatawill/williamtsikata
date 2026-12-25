import { ProjectsSection } from "@/components/projects-section";
import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_PAGE_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const { data } = await sanityFetch({ query: PROJECTS_PAGE_QUERY });

  return <ProjectsSection {...data} />;
}
