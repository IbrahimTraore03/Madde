// Sanity schema: past lecture material listed on the Lectures page.
export default {
  name: "lecture",
  title: "Lecture",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Lecture title",
      type: "string",
      validation: (rule) => rule.required(),
    },
    {
      name: "date",
      title: "Date",
      type: "date",
    },
    {
      name: "speaker",
      title: "Speaker",
      type: "string",
    },
    {
      name: "description",
      title: "Short description",
      type: "text",
      rows: 3,
    },
    {
      name: "materialUrl",
      title: "Link to material",
      type: "url",
      description: "Link to slides/recording (e.g. Google Drive, YouTube).",
    },
    {
      name: "materialFile",
      title: "Or upload a file",
      type: "file",
      description: "Upload the material directly instead of linking.",
    },
  ],
  orderings: [
    {
      title: "Newest first",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "speaker" },
  },
};
