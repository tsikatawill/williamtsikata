import { BlogList } from "@/components/blog-list";
import { getPageMetadata } from "@/lib/metadata";
import { sanityFetch } from "@/sanity/lib/live";
import { BLOG_PAGE_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata() {
  const { data } = await sanityFetch({ query: BLOG_PAGE_QUERY });
  return getPageMetadata(data.page?.seo);
}

export default async function Blog() {
  const { data } = await sanityFetch({ query: BLOG_PAGE_QUERY });

  return <BlogList {...data} />;
}
