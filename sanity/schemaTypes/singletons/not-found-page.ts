import { SearchX } from "lucide-react";
import { defineField, defineType } from "sanity";

export const notFoundPage = defineType({
  name: "notFoundPage",
  title: "404 page",
  type: "document",
  icon: SearchX,
  fields: [
    defineField({
      name: "heading",
      type: "string",
      description: "Also used as the browser title.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "message",
      type: "text",
      rows: 2,
      description: "Line breaks are kept.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "linkText",
      title: "Home link text",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "404 page" }) },
});
