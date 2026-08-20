/* ===== Aqtier – CMS integration (Sanity) =====
   Loads real site content from Sanity and replaces the placeholders.
   Until SANITY_CONFIG.projectId is filled in, this file does nothing and
   the site keeps showing its placeholder content.

   To activate:
   1. Create the Sanity project (see sanity-schemas/SETUP.md).
   2. Paste the project id below.
   3. In sanity.io → project → API → CORS origins: add the site's URL
      (e.g. https://aqtier.se) and http://localhost:8931 for local testing.
*/

const SANITY_CONFIG = {
  projectId: "PASTE_SANITY_PROJECT_ID_HERE",
  dataset: "production",
  apiVersion: "2026-08-01",
};

document.addEventListener("DOMContentLoaded", () => {
  if (!SANITY_CONFIG.projectId || SANITY_CONFIG.projectId.startsWith("PASTE_")) return;
  loadCmsContent();
});

async function sanityQuery(groq) {
  const url =
    `https://${SANITY_CONFIG.projectId}.apicdn.sanity.io/v${SANITY_CONFIG.apiVersion}` +
    `/data/query/${SANITY_CONFIG.dataset}?query=${encodeURIComponent(groq)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Sanity request failed: ${response.status}`);
  const { result } = await response.json();
  return result;
}

async function loadCmsContent() {
  try {
    const [settings, events, materials, team, partners, faqs] = await Promise.all([
      sanityQuery(`*[_type == "siteSettings"][0]{
        "logoUrl": logo.asset->url,
        heroHeading, heroTagline,
        aboutLead, aboutText, visionLead, visionText,
        contactEmail, contactPhone, partnershipsEmail, partnershipsText,
        instagramUrl, whatsappUrl, smsSignupUrl
      }`),
      sanityQuery(`*[_type == "event"] | order(start asc){
        title, start, description, registrationUrl
      }`),
      sanityQuery(`*[_type == "lecture"] | order(date desc){
        title, category, date, speaker, description, materialUrl,
        "fileUrl": materialFile.asset->url
      }`),
      sanityQuery(`*[_type == "teamMember"] | order(order asc){
        name, role, email, "photoUrl": photo.asset->url
      }`),
      sanityQuery(`*[_type == "partner"] | order(order asc){
        name, description, url, "logoUrl": logo.asset->url
      }`),
      sanityQuery(`*[_type == "faq"] | order(order asc){ question, answer }`),
    ]);

    if (settings) applySettings(settings);
    if (events && events.length) applyEvents(events);
    if (materials && materials.length) applyMaterials(materials);
    if (team && team.length) applyTeam(team);
    if (partners && partners.length) applyPartners(partners);
    if (faqs && faqs.length) applyFaqs(faqs);
  } catch (err) {
    // If the CMS is unreachable the site quietly keeps its placeholders.
    console.error("Aqtier CMS load failed:", err);
  }
}

/* ---------- Small DOM helpers ---------- */
function dropNoteNear(el) {
  el?.parentElement?.querySelector(".placeholder-note")?.remove();
  el?.querySelector(".placeholder-note")?.remove();
}

function setLink(selector, url) {
  const el = document.querySelector(selector);
  if (!el || !url) return;
  el.href = url;
  dropNoteNear(el);
}

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (!el || !value) return;
  el.textContent = value;
  if (el.tagName === "A") el.href = `mailto:${value}`;
  dropNoteNear(el);
}

/* Renders Sanity rich text ("blocks") as simple paragraphs. */
function setBlocks(selector, blocks) {
  const el = document.querySelector(selector);
  if (!el || !blocks || !blocks.length) return;
  const lead = el.querySelector(".lead");
  el.innerHTML = "";
  if (lead) el.appendChild(lead);
  blocks.forEach((block) => {
    if (block._type !== "block" || !block.children) return;
    const p = document.createElement("p");
    p.textContent = block.children.map((c) => c.text || "").join("");
    el.appendChild(p);
  });
  dropNoteNear(el);
}

function setLead(containerSelector, value) {
  if (!value) return;
  const lead = document.querySelector(`${containerSelector} .lead`);
  if (lead) lead.textContent = value;
}

/* ---------- Site settings ---------- */
function applySettings(s) {
  // Logo replaces the placeholder circle on every page
  if (s.logoUrl) {
    document.querySelectorAll(".brand-logo").forEach((el) => {
      el.textContent = "";
      el.style.background = "none";
      el.style.boxShadow = "none";
      const img = document.createElement("img");
      img.src = s.logoUrl;
      img.alt = "Aqtier";
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "contain";
      img.style.borderRadius = "50%";
      el.appendChild(img);
    });
    document.querySelectorAll(".brand-logo-note").forEach((el) => el.remove());
  }

  const heading = document.querySelector("[data-hero-heading]");
  if (heading && s.heroHeading) heading.textContent = s.heroHeading;
  const tagline = document.querySelector("[data-hero-tagline]");
  if (tagline && s.heroTagline) tagline.textContent = s.heroTagline;

  setLead("[data-about-text]", s.aboutLead);
  setBlocks("[data-about-text]", s.aboutText);
  setLead("[data-vision-text]", s.visionLead);
  setBlocks("[data-vision-text]", s.visionText);

  setText("[data-contact-email]", s.contactEmail);
  setText("[data-contact-phone]", s.contactPhone);

  const partnerLink = document.querySelector("[data-partnerships-email]");
  if (partnerLink && s.partnershipsEmail) {
    partnerLink.textContent = s.partnershipsEmail;
    partnerLink.href = `mailto:${s.partnershipsEmail}`;
  }

  setLink("[data-link-instagram]", s.instagramUrl);
  setLink("[data-link-whatsapp]", s.whatsappUrl);
  setLink("[data-link-sms]", s.smsSignupUrl);
}

/* ---------- Events: countdown, calendar, event list ---------- */
function applyEvents(events) {
  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.start) > now);

  const next = upcoming[0];
  if (next && document.querySelector("[data-countdown]")) {
    initCountdown(next.start, next.title);
    const registerLink = document.querySelector("[data-register-link]");
    if (registerLink && next.registrationUrl) registerLink.href = next.registrationUrl;
  }

  if (document.querySelector("[data-calendar-grid]")) {
    const map = {};
    events.forEach((e) => {
      map[e.start.slice(0, 10)] = e.title;
    });
    initCalendar(map);
  }

  const list = document.querySelector("[data-event-list]");
  if (list && upcoming.length) {
    list.innerHTML = "";
    upcoming.forEach((e) => {
      const li = document.createElement("li");
      const date = document.createElement("span");
      date.className = "date";
      date.textContent = formatDate(e.start);
      const info = document.createElement("span");
      info.textContent = e.description ? `${e.title} – ${e.description}` : e.title;
      li.append(date, info);
      list.appendChild(li);
    });
  }
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
}

/* ---------- Event materials, grouped by category ---------- */
function applyMaterials(materials) {
  document.querySelectorAll("[data-material-grid]").forEach((grid) => {
    const category = grid.getAttribute("data-material-grid");
    const items = materials.filter((m) => (m.category || "lecture") === category);

    grid.innerHTML = "";

    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "form-note";
      empty.textContent = "Nothing here yet – check back after the next event.";
      grid.appendChild(empty);
      return;
    }

    items.forEach((m) => {
      const card = document.createElement("div");
      card.className = "card lecture-card";

      const h3 = document.createElement("h3");
      h3.textContent = m.title;

      const meta = document.createElement("div");
      meta.className = "lecture-meta";
      meta.textContent = [formatDate(m.date), m.speaker].filter(Boolean).join(" · ");

      const p = document.createElement("p");
      p.textContent = m.description || "";

      card.append(h3, meta, p);

      const url = m.materialUrl || m.fileUrl;
      if (url) {
        const a = document.createElement("a");
        a.href = url;
        a.className = "btn btn-secondary";
        a.textContent = "Open material";
        a.target = "_blank";
        a.rel = "noopener";
        card.appendChild(a);
      }

      grid.appendChild(card);
    });
  });
}

/* ---------- Team ---------- */
function applyTeam(team) {
  const grid = document.querySelector("[data-team-grid]");
  if (!grid) return;
  grid.innerHTML = "";
  dropNoteNear(grid.parentElement);

  team.forEach((person) => {
    const card = document.createElement("div");
    card.className = "card team-card";

    if (person.photoUrl) {
      const img = document.createElement("img");
      img.src = person.photoUrl;
      img.alt = person.name;
      img.className = "team-photo";
      card.appendChild(img);
    }

    const name = document.createElement("strong");
    name.textContent = person.name;

    const role = document.createElement("div");
    role.className = "team-role";
    role.textContent = person.role || "";

    card.append(name, role);

    if (person.email) {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = `mailto:${person.email}`;
      a.textContent = person.email;
      p.appendChild(a);
      card.appendChild(p);
    }

    grid.appendChild(card);
  });

  // Remove the "job titles are provisional" note once real data is in
  grid.parentElement.querySelector(".form-note")?.remove();
}

/* ---------- Partnerships ---------- */
function applyPartners(partners) {
  const grid = document.querySelector("[data-partner-grid]");
  if (!grid) return;
  grid.innerHTML = "";

  partners.forEach((partner) => {
    const card = document.createElement(partner.url ? "a" : "div");
    card.className = "card partner-card";
    if (partner.url) {
      card.href = partner.url;
      card.target = "_blank";
      card.rel = "noopener";
    }

    if (partner.logoUrl) {
      const img = document.createElement("img");
      img.src = partner.logoUrl;
      img.alt = partner.name;
      img.className = "partner-logo";
      card.appendChild(img);
    }

    const name = document.createElement("strong");
    name.textContent = partner.name;

    const p = document.createElement("p");
    p.textContent = partner.description || "";

    card.append(name, p);
    grid.appendChild(card);
  });
}

/* ---------- FAQ ---------- */
function applyFaqs(faqs) {
  const list = document.querySelector("[data-faq-list]");
  if (!list) return;
  list.innerHTML = "";

  faqs.forEach((item) => {
    const wrap = document.createElement("div");
    wrap.className = "faq-item card";

    const q = document.createElement("h3");
    q.textContent = item.question;

    const a = document.createElement("p");
    a.textContent = item.answer;

    wrap.append(q, a);
    list.appendChild(wrap);
  });
}
