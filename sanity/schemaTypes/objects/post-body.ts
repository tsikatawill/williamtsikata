import { defineArrayMember, defineField, defineType } from "sanity";

import { linkAnnotation } from "./link-annotation";

export const postBody = defineType({
  name: "postBody",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      // The post title is the page's h1, so the body starts at h2.
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Subheading", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      marks: { annotations: [linkAnnotation] },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          description: "Describes the image for people who can't see it.",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "caption", type: "string" }),
      ],
    }),
    defineArrayMember({ type: "codeBlock" }),
  ],
});
