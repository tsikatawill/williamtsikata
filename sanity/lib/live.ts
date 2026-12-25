// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { defineLive } from "next-sanity/live";
import { client } from './client'

export const { sanityFetch, SanityLive } = defineLive({
  client,
  // Open tabs update live. This covers edits published while nobody is on the
  // site, which would otherwise stay cached until the next deploy.
  fetchOptions: { revalidate: 60 },
  // Only published content is shown, so no tokens are needed.
  serverToken: false,
  browserToken: false,
});
