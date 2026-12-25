import { PenLine } from "lucide-react";

import { BlogPostItem } from "@/components/blog-post-item";
import { EmptyState } from "@/components/empty-state";
import type { BLOG_PAGE_QUERYResult } from "@/sanity.types";

export function BlogList({ page, posts }: BLOG_PAGE_QUERYResult) {
  if (posts.length === 0) {
    return <EmptyState icon={PenLine} content={page?.emptyState} />;
  }

  return (
    <section className="py-6">
      <div className="flex flex-col">
        {posts.map((post) => (
          <BlogPostItem key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
