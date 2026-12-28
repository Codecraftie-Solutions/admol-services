import { defineArrayMember, defineField, defineType } from "sanity";
import { services } from "../../content/services";

const imageWithAlt = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: "image",
    group: "photos",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternative text",
        type: "string",
        description: "Describe the photo for screen readers and search engines.",
        validation: (r) => r.required(),
      }),
    ],
    validation: required ? (r) => r.required() : undefined,
  });

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "location", title: "Location" },
    { name: "story", title: "Write-up" },
    { name: "photos", title: "Photos" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "basics",
      description: 'Short, e.g. "Solar street lights"',
      validation: (r) => r.required().max(60),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "basics",
      description: "The page address, e.g. /projects/solar-street-lights-osogbo",
      options: { source: (doc) => `${doc.title ?? ""} ${doc.place ?? ""}`, maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      group: "basics",
      options: {
        list: ["Solar energy", "Street lighting", "Water", "Electrical", "Civil works", "Security", "Contracting"],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "service",
      title: "Related service",
      type: "string",
      group: "basics",
      options: { list: services.map((s) => ({ title: s.name, value: s.slug })) },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 2,
      group: "basics",
      description: "One line shown on project cards.",
      validation: (r) => r.required().max(140),
    }),
    defineField({
      name: "metaDescription",
      title: "Search description",
      type: "text",
      rows: 2,
      group: "basics",
      description: "Shown in Google results. Keep under 160 characters.",
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      group: "basics",
      description: "Lower numbers show first. The first project features in the home hero.",
      initialValue: 10,
    }),

    defineField({ name: "place", type: "string", group: "location", description: 'Town or area, e.g. "Osogbo"', validation: (r) => r.required() }),
    defineField({ name: "state", type: "string", group: "location", description: 'e.g. "Osun" or "FCT"', validation: (r) => r.required() }),
    defineField({
      name: "latitude",
      type: "number",
      group: "location",
      description: "From the GPS-camera stamp, e.g. 7.791036",
      validation: (r) => r.required().min(4).max(14),
    }),
    defineField({
      name: "longitude",
      type: "number",
      group: "location",
      description: "From the GPS-camera stamp, e.g. 4.550939",
      validation: (r) => r.required().min(2).max(15),
    }),
    defineField({
      name: "photographed",
      title: "Date photographed",
      type: "date",
      group: "location",
      validation: (r) => r.required(),
    }),

    defineField({ name: "headline", type: "string", group: "story", description: "Page heading", validation: (r) => r.required() }),
    defineField({
      name: "facts",
      title: "Key facts",
      type: "array",
      group: "story",
      description: "Up to six label/value pairs shown under the heading.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "value", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
      validation: (r) => r.max(6),
    }),
    defineField({ name: "overview", type: "text", rows: 5, group: "story", validation: (r) => r.required() }),
    defineField({ name: "scopeTitle", title: "Scope heading", type: "string", group: "story", validation: (r) => r.required() }),
    defineField({ name: "scopeBody", title: "Scope paragraph", type: "text", rows: 4, group: "story", validation: (r) => r.required() }),
    defineField({
      name: "scope",
      title: "What we did (bullet points)",
      type: "array",
      group: "story",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.min(1).max(8),
    }),
    defineField({ name: "closingTitle", title: "Gallery heading", type: "string", group: "story", validation: (r) => r.required() }),
    defineField({ name: "closingBody", title: "Gallery intro", type: "text", rows: 2, group: "story", validation: (r) => r.required() }),

    imageWithAlt("cover", "Cover photo", true),
    defineField({
      name: "gallery",
      type: "array",
      group: "photos",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alternative text", type: "string", validation: (r) => r.required() })],
        }),
      ],
    }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title", place: "place", state: "state", media: "cover" },
    prepare: ({ title, place, state, media }) => ({ title, subtitle: [place, state].filter(Boolean).join(", "), media }),
  },
});
