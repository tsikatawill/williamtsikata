import { defineField, defineType } from "sanity";

export const emptyState = defineType({
  name: "emptyState",
  title: "Empty message",
  type: "object",
  description: "Shown while there is nothing to list yet.",
  fields: [
    defineField({
      name: "heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "message",
      type: "text",
      rows: 2,
      description: "Line breaks are kept.",
      validation: (rule) => rule.required(),
    }),
  ],
});
