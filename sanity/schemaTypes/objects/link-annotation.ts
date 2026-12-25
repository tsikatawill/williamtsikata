import { defineArrayMember, defineField } from "sanity";

export const linkAnnotation = defineArrayMember({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      validation: (rule) =>
        rule
          .required()
          .uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }),
    }),
  ],
});
