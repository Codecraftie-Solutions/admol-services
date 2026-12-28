import { defineArrayMember, defineField, defineType } from "sanity";
import { services } from "../../content/services";

export const servicePlan = defineType({
  name: "servicePlan",
  title: "Maintenance plan",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      description: 'e.g. "Inverter & battery care"',
      validation: (r) => r.required().max(50),
    }),
    defineField({
      name: "service",
      title: "Related service",
      type: "string",
      options: { list: services.map((s) => ({ title: s.name, value: s.slug })) },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "frequency",
      title: "Visit frequency",
      type: "string",
      description: 'e.g. "Every 3 months"',
      validation: (r) => r.required(),
    }),
    defineField({
      name: "includes",
      title: "What each visit includes",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.required().min(2).max(8),
    }),
    defineField({
      name: "idealFor",
      title: "Ideal for",
      type: "string",
      description: 'e.g. "Homes, offices and clinics with an Admoltech or third-party inverter"',
    }),
    defineField({
      name: "price",
      title: "Price line (optional)",
      type: "string",
      description: 'Shown as written, e.g. "From ₦… per year". Leave empty to show "Price on request".',
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      initialValue: 10,
    }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "frequency" } },
});
