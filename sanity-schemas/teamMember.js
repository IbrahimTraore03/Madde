// Sanity schema: a person on the Aqtier team, shown on the Contact page.
export default {
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    },
    {
      name: "role",
      title: "Role / title",
      type: "string",
      description: 'E.g. "Co-founder & CEO".',
    },
    {
      name: "email",
      title: "Email address",
      type: "string",
    },
    {
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      description: "Optional. Shown as a round portrait on the card.",
    },
    {
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first (1, 2, 3 …).",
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
    select: { title: "name", subtitle: "role", media: "photo" },
  },
};
