import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "Search & sharing",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      description: "Shown in the browser tab and in search results.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Shown in search results and when the page is shared.",
      validation: (rule) => [
        rule.required(),
        rule.max(160).warning("Search engines usually cut off after 160."),
      ],
    }),
  ],
});
