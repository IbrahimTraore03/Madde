// Sanity schema: a partner organisation shown on the About page.
export default {
  name: "partner",
  title: "Partnership",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Organisation name",
      type: "string",
      validation: (rule) => rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: 'E.g. "In our collaboration with …".',
    },
    {
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
      description: "Optional. Shown above the name on the card.",
    },
    {
      name: "url",
      title: "Website",
      type: "url",
      description: "Optional. Makes the card clickable.",
    },
    {
      name: "order",
      title: "Sort order",
      type: "number",
      initialValue: 10,
    },
  ],
  orderings: [
    {
      title: "Sort order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", media: "logo" },
  },
};
