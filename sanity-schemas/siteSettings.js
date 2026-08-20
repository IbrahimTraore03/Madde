// Sanity schema: site-wide settings edited from the admin (Sanity Studio).
// One single document controls the logo, texts and links shown across the site.
export default {
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "brand", title: "Logo & hero" },
    { name: "about", title: "About & vision" },
    { name: "contact", title: "Contact" },
    { name: "links", title: "Social links" },
  ],

  fields: [
    /* ---------- Logo & hero ---------- */
    {
      name: "logo",
      title: "Logo",
      type: "image",
      group: "brand",
      description: "Replaces the placeholder circle in the header. Square images work best.",
      options: { hotspot: true },
    },
    {
      name: "heroHeading",
      title: "Home page headline",
      type: "string",
      group: "brand",
      description: 'Big text on the home page, e.g. "An investment community for women".',
    },
    {
      name: "heroTagline",
      title: "Home page tagline",
      type: "text",
      rows: 2,
      group: "brand",
      description: "The sentence below the headline.",
    },

    /* ---------- About & vision ---------- */
    {
      name: "aboutLead",
      title: "About – opening sentence",
      type: "text",
      rows: 2,
      group: "about",
      description: "The larger intro sentence at the top of the About page.",
    },
    {
      name: "aboutText",
      title: "About us text",
      type: "array",
      of: [{ type: "block" }],
      group: "about",
      description: "The paragraphs below the opening sentence.",
    },
    {
      name: "visionLead",
      title: "Vision – opening sentence",
      type: "text",
      rows: 2,
      group: "about",
    },
    {
      name: "visionText",
      title: "Vision text",
      type: "array",
      of: [{ type: "block" }],
      group: "about",
    },

    /* ---------- Contact ---------- */
    {
      name: "contactEmail",
      title: "General inquiries email",
      type: "string",
      group: "contact",
    },
    {
      name: "contactPhone",
      title: "Phone number",
      type: "string",
      group: "contact",
      description: "Leave empty to hide the phone card.",
    },
    {
      name: "partnershipsEmail",
      title: "Partnerships email",
      type: "string",
      group: "contact",
    },
    {
      name: "partnershipsText",
      title: "Partnerships intro text",
      type: "text",
      rows: 4,
      group: "contact",
    },

    /* ---------- Social links ---------- */
    {
      name: "instagramUrl",
      title: "Instagram link",
      type: "url",
      group: "links",
    },
    {
      name: "whatsappUrl",
      title: "WhatsApp group link",
      type: "url",
      group: "links",
    },
    {
      name: "smsSignupUrl",
      title: "SMS updates sign-up link",
      type: "url",
      group: "links",
    },
  ],

  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
};
