import { MessageMediums } from "@/components/message-mediums";
import { RichText } from "@/components/rich-text";
import { getPageMetadata } from "@/lib/metadata";
import { sanityFetch } from "@/sanity/lib/live";
import { CONTACT_PAGE_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";

export async function generateMetadata() {
  const { data } = await sanityFetch({ query: CONTACT_PAGE_QUERY });
  return getPageMetadata(data?.seo);
}

export default async function Contact() {
  const { data } = await sanityFetch({ query: CONTACT_PAGE_QUERY });
  if (!data) notFound();

  return (
    <section className="space-y-10 py-6">
      <div className="space-y-4">
        <RichText value={data.intro} />
      </div>

      <MessageMediums links={data.links} />
    </section>
  );
}
