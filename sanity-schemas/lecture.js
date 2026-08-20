// Sanity schema: past event material listed on the Event materials page,
// grouped into Lectures / Workshops / Guest industry experts.
export default {
  name: "lecture",
  title: "Event material",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Lecture", value: "lecture" },
          { title: "Workshop", value: "workshop" },
          { title: "Guest industry expert", value: "guest" },
        ],
        layout: "radio",
      },
      initialValue: "lecture",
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
    select: { title: "title", subtitle: "category" },
  },
};
