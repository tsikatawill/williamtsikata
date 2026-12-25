import type { StructureResolver } from "sanity/structure";

import { singletons } from "./schemaTypes";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("post").title("Blog posts"),
      S.documentTypeListItem("contactLink").title("Contact links"),
      S.divider(),
      ...singletons.map(({ name, title, icon }) =>
        S.listItem()
          .id(name)
          .title(title ?? name)
          .icon(icon)
          .child(S.document().schemaType(name).documentId(name)),
      ),
    ]);
