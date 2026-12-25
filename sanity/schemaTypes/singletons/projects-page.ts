import { LayoutGrid } from "lucide-react";
import { defineField, defineType } from "sanity";

export const projectsPage = defineType({
  name: "projectsPage",
  title: "Projects page",
  type: "document",
  icon: LayoutGrid,
  fields: [
    defineField({
      name: "emptyState",
      type: "emptyState",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Projects page" }) },
});
