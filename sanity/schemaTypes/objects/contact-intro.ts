import { MessageCircle } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

import { linkAnnotation } from "./link-annotation";

export const contactIntro = defineType({
  name: "contactIntro",
  title: "Intro",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [{ title: "Normal", value: "normal" }],
      lists: [],
      marks: {
        annotations: [
          linkAnnotation,
          defineArrayMember({
            name: "tooltip",
            title: "Tooltip",
            type: "object",
            icon: MessageCircle,
            fields: [
              defineField({
                name: "heading",
                type: "string",
                validation: (rule) => rule.required(),
              }),
              defineField({
                name: "text",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ],
          }),
        ],
      },
    }),
  ],
});
