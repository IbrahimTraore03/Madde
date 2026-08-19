// Sanity schema: site-wide settings edited from the admin (Sanity Studio).
// One single document controls the texts and links shown across the site.
export default {
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    {
      name: "aboutText",
      title: "About us text",
      type: "array",
      of: [{ type: "block" }],
      description: "Shown on the About us page.",
    },
    {
      name: "visionText",
      title: "Vision text",
      type: "array",
      of: [{ type: "block" }],
      description: "Shown below the about text on the About us page.",
    },
    {
      name: "contactEmail",
      title: "Contact email",
      type: "string",
      description: "Shown on the Contact page.",
    },
    {
      name: "contactPhone",
      title: "Contact phone",
      type: "string",
      description: "Shown on the Contact page. Leave empty to hide.",
    },
    {
      name: "instagramUrl",
      title: "Instagram group link",
      type: "url",
    },
    {
      name: "whatsappUrl",
      title: "WhatsApp group link",
      type: "url",
    },
    {
      name: "smsSignupUrl",
      title: "SMS updates sign-up link",
      type: "url",
    },
  ],
};
