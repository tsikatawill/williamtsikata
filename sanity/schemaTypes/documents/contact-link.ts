import { Link } from "lucide-react";
import { defineField, defineType } from "sanity";

export const contactLink = defineType({
  name: "contactLink",
  title: "Contact link",
  type: "document",
  icon: Link,
  fields: [
    defineField({
      name: "platform",
      type: "string",
      description: "Decides which icon is shown.",
      options: {
        list: [
          { title: "Email", value: "email" },
          { title: "GitHub", value: "github" },
          { title: "LinkedIn", value: "linkedin" },
          { title: "X", value: "x" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      type: "string",
      description: "The text shown on the contact page, e.g. your handle.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "For email, use mailto:you@example.com",
      validation: (rule) =>
        rule.required().uri({ scheme: ["http", "https", "mailto", "tel"] }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "platform" } },
});
