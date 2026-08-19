/* ===== Aqtiers – CMS integration (Sanity) =====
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
    const [settings, events, lectures] = await Promise.all([
      sanityQuery(`*[_type == "siteSettings"][0]{
        aboutText, visionText, contactEmail, contactPhone,
        instagramUrl, whatsappUrl, smsSignupUrl
      }`),
      sanityQuery(`*[_type == "event"] | order(start asc){
        title, start, description, registrationUrl
      }`),
      sanityQuery(`*[_type == "lecture"] | order(date desc){
        title, date, speaker, description, materialUrl,
        "fileUrl": materialFile.asset->url
      }`),
    ]);

    if (settings) applySettings(settings);
    if (events && events.length) applyEvents(events);
    if (lectures && lectures.length) applyLectures(lectures);
  } catch (err) {
    // If the CMS is unreachable the site quietly keeps its placeholders.
    console.error("Aqtiers CMS load failed:", err);
  }
}

/* ---------- Site settings: links, contact, about ---------- */
function applySettings(s) {
  setLink("[data-link-instagram]", s.instagramUrl);
  setLink("[data-link-whatsapp]", s.whatsappUrl);
  setLink("[data-link-sms]", s.smsSignupUrl);

  setText("[data-contact-email]", s.contactEmail);
  setText("[data-contact-phone]", s.contactPhone);

  setBlocks("[data-about-text]", s.aboutText);
  setBlocks("[data-vision-text]", s.visionText);
}

function setLink(selector, url) {
  const el = document.querySelector(selector);
  if (!el || !url) return;
  el.href = url;
  el.querySelector(".placeholder-note")?.remove();
}

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (!el || !value) return;
  el.textContent = value;
  el.parentElement.querySelector(".placeholder-note")?.remove();
}

/* Renders Sanity rich text ("blocks") as simple paragraphs. */
function setBlocks(selector, blocks) {
  const el = document.querySelector(selector);
  if (!el || !blocks || !blocks.length) return;
  el.innerHTML = "";
  blocks.forEach((block) => {
    if (block._type !== "block" || !block.children) return;
    const p = document.createElement("p");
    p.textContent = block.children.map((c) => c.text || "").join("");
    el.appendChild(p);
  });
  el.parentElement.querySelector(".placeholder-note")?.remove();
}

/* ---------- Events: countdown, calendar, event list ---------- */
function applyEvents(events) {
  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.start) > now);

  // Countdown + registration link on the home page
  const next = upcoming[0];
  if (next && document.querySelector("[data-countdown]")) {
    initCountdown(next.start, next.title);
    const registerLink = document.querySelector("[data-register-link]");
    if (registerLink && next.registrationUrl) registerLink.href = next.registrationUrl;
  }

  // Calendar grid: mark every event day
  if (document.querySelector("[data-calendar-grid]")) {
    const map = {};
    events.forEach((e) => {
      map[e.start.slice(0, 10)] = e.title;
    });
    initCalendar(map);
  }

  // Upcoming events list on the calendar page
  const list = document.querySelector("[data-event-list]");
  if (list && upcoming.length) {
    list.innerHTML = "";
    upcoming.forEach((e) => {
      const li = document.createElement("li");
      const date = document.createElement("span");
      date.className = "date";
      date.textContent = new Date(e.start).toLocaleDateString("en-GB", {
        day: "numeric", month: "short", year: "numeric",
      });
      const info = document.createElement("span");
      info.textContent = e.description ? `${e.title} – ${e.description}` : e.title;
      li.append(date, info);
      list.appendChild(li);
    });
  }
}

/* ---------- Lectures page ---------- */
function applyLectures(lectures) {
  const grid = document.querySelector("[data-lecture-grid]");
  if (!grid) return;
  grid.innerHTML = "";

  lectures.forEach((l) => {
    const card = document.createElement("div");
    card.className = "card lecture-card";

    const h3 = document.createElement("h3");
    h3.textContent = l.title;

    const meta = document.createElement("div");
    meta.className = "lecture-meta";
    const date = l.date
      ? new Date(l.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
      : "";
    meta.textContent = [date, l.speaker].filter(Boolean).join(" · ");

    const p = document.createElement("p");
    p.textContent = l.description || "";

    card.append(h3, meta, p);

    const url = l.materialUrl || l.fileUrl;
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
}
