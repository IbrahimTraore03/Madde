/* ===== Aqtiers – delad JavaScript =====
   OBS: Detta är en skiss/prototyp. Formulären skickar INTE till någon
   riktig server/databas – de visar bara en bekräftelse i gränssnittet.
   Koppla på en riktig tjänst (t.ex. Mailchimp, Google Forms, ett API)
   innan sidan går live på riktigt.
*/

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initCountdown();
  initFakeForms();
  initCalendar();
});

/* ---------- Mobilmeny ---------- */
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---------- Nedräkning till nästa event ----------
   PLATSHÅLLARE: byt ut datumet nedan mot det riktiga eventdatumet.
*/
function initCountdown() {
  const box = document.querySelector("[data-countdown]");
  if (!box) return;

  // PLATSHÅLLARDATUM – byt ut mot riktigt eventdatum (ÅÅÅÅ-MM-DDTHH:MM:SS)
  const targetDate = new Date("2026-10-17T18:00:00");

  const els = {
    days: box.querySelector("[data-days]"),
    hours: box.querySelector("[data-hours]"),
    minutes: box.querySelector("[data-minutes]"),
    seconds: box.querySelector("[data-seconds]"),
  };

  function tick() {
    const now = new Date();
    let diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
      box.querySelector(".countdown-timer").innerHTML =
        '<p class="event-name">Eventet har startat – vi ses där! 🎉</p>';
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);
    const seconds = Math.floor(diff / 1000);

    if (els.days) els.days.textContent = String(days);
    if (els.hours) els.hours.textContent = String(hours).padStart(2, "0");
    if (els.minutes) els.minutes.textContent = String(minutes).padStart(2, "0");
    if (els.seconds) els.seconds.textContent = String(seconds).padStart(2, "0");
  }

  tick();
  const timer = setInterval(tick, 1000);
}

/* ---------- Formulär (signup / frågelåda / kontakt) ----------
   UI-only: förhindrar riktig submit och visar en bekräftelse istället.
*/
function initFakeForms() {
  document.querySelectorAll("form[data-fake-submit]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const successBox = form.parentElement.querySelector(".form-success");
      if (successBox) {
        successBox.classList.add("visible");
      }
      form.reset();
    });
  });
}

/* ---------- Enkel månadskalender ---------- */
function initCalendar() {
  const grid = document.querySelector("[data-calendar-grid]");
  const label = document.querySelector("#calendar-month-label");
  if (!grid || !label) return;

  const weekdays = ["Mån", "Tis", "Ons", "Tors", "Fre", "Lör", "Sön"];
  const monthNames = [
    "Januari", "Februari", "Mars", "April", "Maj", "Juni",
    "Juli", "Augusti", "September", "Oktober", "November", "December",
  ];

  // PLATSHÅLLARE: exempel-events. Byt ut/komplettera med riktiga datum.
  const events = {
    // "ÅÅÅÅ-MM-DD": "Namn på event"
  };
  const today = new Date();
  const sample1 = new Date(today.getFullYear(), today.getMonth(), 12);
  const sample2 = new Date(today.getFullYear(), today.getMonth(), 22);
  events[formatKey(sample1)] = "Exempel-event (platshållare)";
  events[formatKey(sample2)] = "Exempel-event (platshållare)";

  let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);

  function formatKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function render() {
    grid.innerHTML = "";
    weekdays.forEach((wd) => {
      const el = document.createElement("div");
      el.className = "weekday";
      el.textContent = wd;
      grid.appendChild(el);
    });

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    label.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    // Måndag som första veckodag (0 = måndag ... 6 = söndag)
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement("div");
      empty.className = "day empty";
      grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dayEl = document.createElement("div");
      const cellDate = new Date(year, month, d);
      const key = formatKey(cellDate);
      let className = "day";
      if (
        cellDate.getFullYear() === today.getFullYear() &&
        cellDate.getMonth() === today.getMonth() &&
        cellDate.getDate() === today.getDate()
      ) {
        className += " today";
      }
      if (events[key]) {
        className += " event";
        dayEl.title = events[key];
      }
      dayEl.className = className;
      dayEl.textContent = String(d);
      grid.appendChild(dayEl);
    }
  }

  document.querySelector("#calendar-prev")?.addEventListener("click", () => {
    viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
    render();
  });
  document.querySelector("#calendar-next")?.addEventListener("click", () => {
    viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
    render();
  });

  render();
}
