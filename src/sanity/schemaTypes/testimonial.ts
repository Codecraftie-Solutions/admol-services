import { defineField, defineType } from "sanity";
import { services } from "../../content/services";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      type: "text",
      rows: 4,
      description: "The client's words. Short and specific works best: what changed after the job?",
      validation: (r) => r.required().min(20).max(400),
    }),
    defineField({
      name: "name",
      title: "Client name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "role",
      title: "Role and organisation",
      type: "string",
      description: 'e.g. "Estate manager, Sunrise Estate"',
      validation: (r) => r.required(),
    }),
    defineField({
      name: "location",
      type: "string",
      description: 'Optional, e.g. "Lugbe, Abuja"',
    }),
    defineField({
      name: "service",
      title: "Service",
      type: "string",
      options: { list: services.map((s) => ({ title: s.name, value: s.name })) },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "photo",
      title: "Client photo (optional)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "approved",
      title: "The client approved this quote for the website",
      type: "boolean",
      description: "Only approved testimonials appear on the site.",
      initialValue: false,
      validation: (r) =>
        r.custom((v) => (v === true ? true : "Tick this once the client has agreed to be quoted.")).warning(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower numbers show first.",
      initialValue: 10,
    }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", subtitle: "service", approved: "approved", media: "photo" },
    prepare: ({ title, subtitle, approved, media }) => ({
      title,
      subtitle: `${subtitle ?? ""}${approved ? "" : " · not approved yet"}`,
      media,
    }),
  },
});
