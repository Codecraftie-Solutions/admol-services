"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes, SETTINGS_ID } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "admoltech",
  title: "Admoltech",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Site settings is a single document: no "create new" or duplicate.
    templates: (templates) => templates.filter((t) => t.schemaType !== "siteSettings"),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === "siteSettings"
        ? actions.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? ""))
        : actions,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("post").title("Blog posts"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
            S.documentTypeListItem("servicePlan").title("Maintenance plans"),
            S.divider(),
            S.listItem()
              .title("Site settings")
              .id(SETTINGS_ID)
              .child(S.document().schemaType("siteSettings").documentId(SETTINGS_ID).title("Site settings")),
          ]),
    }),
  ],
  api: { apiVersion },
});
