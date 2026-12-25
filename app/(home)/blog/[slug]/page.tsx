import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getNotFoundMetadata } from "@/components/not-found-message";
import { RichText } from "@/components/rich-text";
import { formatDate, getReadTime } from "@/lib/blog";
import { getPageMetadata } from "@/lib/metadata";
import { client } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { POST_QUERY, POST_SLUGS_QUERY } from "@/sanity/lib/queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return client.withConfig({ useCdn: false }).fetch(POST_SLUGS_QUERY);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data } = await sanityFetch({ query: POST_QUERY, params });
  const { post } = data;

  if (!post) {
    return getNotFoundMetadata();
  }

  const metadata = await getPageMetadata(post);

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { data } = await sanityFetch({ query: POST_QUERY, params });
  const { post, backLinkText } = data;

  if (!post) {
    notFound();
  }

  return (
    <article className="py-8">
      <Link
        href="/blog"
        className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        {backLinkText}
      </Link>
      <div className="text-muted-foreground mb-4 flex items-center gap-3 text-sm">
        <time dateTime={post.publishedAt}>
          {formatDate(post.publishedAt, "long")}
        </time>
        <span aria-hidden="true">&middot;</span>
        <span>{getReadTime(post.characters)} min read</span>
      </div>
      <h1 className="font-heading text-foreground text-2xl font-bold">
        {post.title}
      </h1>
      <p className="text-muted-foreground mt-4">{post.description}</p>
      <div className="mt-8 space-y-5">
        <RichText value={post.body} />
      </div>
    </article>
  );
}
