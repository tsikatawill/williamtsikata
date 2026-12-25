import { Newspaper } from "lucide-react";
import { defineField, defineType } from "sanity";

export const blogPage = defineType({
  name: "blogPage",
  title: "Blog page",
  type: "document",
  icon: Newspaper,
  fields: [
    defineField({
      name: "emptyState",
      type: "emptyState",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "backLinkText",
      type: "string",
      description: "The link at the top of each post.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seo",
      type: "seo",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Blog page" }) },
});
