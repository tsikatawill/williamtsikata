import { Settings } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: Settings,
  groups: [
    { name: "header", title: "Header", default: true },
    { name: "navigation", title: "Navigation" },
    { name: "footer", title: "Footer" },
    { name: "seo", title: "Search & sharing" },
  ],
  fields: [
    defineField({
      name: "name",
      type: "string",
      group: "header",
      description: "Also added to the end of every page's browser title.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "badge",
      type: "string",
      group: "header",
      description: "The small pill under your name. Leave empty to hide it.",
    }),
    defineField({
      name: "intro",
      type: "text",
      rows: 4,
      group: "header",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "navigation",
      title: "Tab names",
      type: "object",
      group: "navigation",
      fields: [
        defineField({
          name: "projects",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "blog",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "contact",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "footer",
      type: "object",
      group: "footer",
      fields: [
        defineField({
          name: "creditText",
          type: "string",
          description: 'The text before the link, e.g. "Built by".',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "creditLinkText",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "creditUrl",
          title: "Credit URL",
          type: "url",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "copyright",
          type: "string",
          description: "The © and current year are added after this.",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "links",
          title: "Icon links",
          type: "array",
          description: "Drag to reorder.",
          of: [
            defineArrayMember({
              type: "reference",
              to: [{ type: "contactLink" }],
            }),
          ],
          validation: (rule) => rule.unique(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seo",
      title: "Home page and defaults",
      type: "seo",
      group: "seo",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "xHandle",
      title: "X handle",
      type: "string",
      group: "seo",
      description: "Credited when pages are shared on X, e.g. @dev_willman",
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
