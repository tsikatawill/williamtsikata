import { FolderKanban } from "lucide-react";
import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: FolderKanban,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
      description: "One short sentence. The site cuts it off after two lines.",
      validation: (rule) => [
        rule.required(),
        rule
          .max(90)
          .warning("Keep it under 90 characters so it isn't cut off."),
      ],
    }),
    defineField({
      name: "image",
      type: "image",
      description: "Shown at 1200 × 630 in the grid view.",
      options: { hotspot: true },
      validation: (rule) => rule.required().assetRequired(),
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          description: "Describes the image for people who can't see it.",
        }),
      ],
    }),
    defineField({
      name: "previewUrl",
      title: "Live site URL",
      type: "url",
      description: "Leave empty to hide the link.",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      description: "Leave empty to hide the link.",
    }),
    defineField({
      name: "order",
      type: "number",
      description:
        "Lower numbers come first. Projects without one follow, newest first.",
    }),
  ],
  orderings: [
    {
      title: "Site order",
      name: "siteOrder",
      by: [
        { field: "order", direction: "asc" },
        { field: "_createdAt", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "description", media: "image" },
  },
});
