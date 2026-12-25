import { cache } from "react";

import { sanityFetch } from "./live";
import { SITE_SETTINGS_QUERY } from "./queries";

/** Used by the layout, header, footer and page metadata in the same render. */
export const getSiteSettings = cache(async () => {
  const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY });
  return data;
});
