// Sanity schema: an event. The next upcoming event (by start date) drives
// the countdown on the home page; all events show up in the calendar.
export default {
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Event name",
      type: "string",
      validation: (rule) => rule.required(),
    },
    {
      name: "start",
      title: "Start date and time",
      type: "datetime",
      validation: (rule) => rule.required(),
    },
    {
      name: "description",
      title: "Short description",
      type: "text",
      rows: 3,
    },
    {
      name: "registrationUrl",
      title: "Registration link",
      type: "url",
      description: "Where visitors sign up for this event. Leave empty to point to the newsletter instead.",
    },
  ],
  orderings: [
    {
      title: "Start date",
      name: "startAsc",
      by: [{ field: "start", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "start" },
  },
};
