import { type SchemaTypeDefinition } from "sanity";

import { contactLink } from "./documents/contact-link";
import { post } from "./documents/post";
import { project } from "./documents/project";
import { codeBlock } from "./objects/code-block";
import { contactIntro } from "./objects/contact-intro";
import { emptyState } from "./objects/empty-state";
import { postBody } from "./objects/post-body";
import { seo } from "./objects/seo";
import { blogPage } from "./singletons/blog-page";
import { contactPage } from "./singletons/contact-page";
import { notFoundPage } from "./singletons/not-found-page";
import { projectsPage } from "./singletons/projects-page";
import { siteSettings } from "./singletons/site-settings";

/** One-off documents. Each has a fixed ID equal to its type name. */
export const singletons = [
  siteSettings,
  projectsPage,
  blogPage,
  contactPage,
  notFoundPage,
];
export const singletonTypes = new Set<string>(singletons.map((s) => s.name));

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    ...singletons,
    project,
    post,
    contactLink,
    seo,
    emptyState,
    codeBlock,
    postBody,
    contactIntro,
  ],
};
