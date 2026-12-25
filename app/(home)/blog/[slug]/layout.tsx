import { PageContent } from "@/components/page-content";

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageContent>{children}</PageContent>;
}
