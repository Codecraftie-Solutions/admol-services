import { defineArrayMember, defineField, defineType } from "sanity";

/** Single document holding the contact details shown across the site. */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "phones",
      title: "Phone numbers",
      type: "array",
      description: "The first number is the main one (header, footer, call buttons).",
      of: [
        defineArrayMember({
          type: "string",
          validation: (r) =>
            r.regex(/^\+234[\d ]{10,14}$/, { name: "Nigerian number in +234 format" }).error(
              "Use the +234 format, e.g. +234 906 070 4168",
            ),
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      type: "string",
      description: "In +234 format. Used for every WhatsApp button.",
      validation: (r) => r.required().regex(/^\+234[\d ]{10,14}$/),
    }),
    defineField({
      name: "email",
      title: "Public email",
      type: "string",
      validation: (r) => r.required().email(),
    }),
    defineField({ name: "address", title: "Office address", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "hours",
      title: "Business hours",
      type: "string",
      description: 'Optional, e.g. "Mon–Fri 8am–5pm, Sat 9am–2pm"',
    }),
    defineField({
      name: "social",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "platform",
              type: "string",
              options: { list: ["Facebook", "LinkedIn", "Instagram", "X", "YouTube", "TikTok"] },
              validation: (r) => r.required(),
            }),
            defineField({ name: "url", type: "url", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "platform", subtitle: "url" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
