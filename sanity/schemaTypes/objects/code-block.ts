import { Code } from "lucide-react";
import { defineField, defineType } from "sanity";

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code block",
  type: "object",
  icon: Code,
  fields: [
    defineField({
      name: "label",
      type: "string",
      description: "Optional file name or language, e.g. app/page.tsx",
    }),
    defineField({
      name: "code",
      type: "text",
      rows: 12,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "code" } },
});
