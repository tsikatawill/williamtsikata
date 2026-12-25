import { NotFoundMessage } from "@/components/not-found-message";

// For notFound() calls inside the site, e.g. a missing blog post.
export default function NotFound() {
  return <NotFoundMessage />;
}
