import { Mail } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  icon: Mail,
  fields: [
    defineField({
      name: "intro",
      type: "contactIntro",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "links",
      title: "Contact links",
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
    defineField({
      name: "seo",
      type: "seo",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Contact page" }) },
});
