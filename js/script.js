/* ===== Aqtiers – shared JavaScript =====
   NOTE: Forms marked data-fake-submit are still prototype-only.
   Content (countdown date, calendar events, texts) is placeholder until
   js/cms.js is configured with a Sanity project id – then real content
   is loaded from the CMS and these defaults are replaced.
*/

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initCountdown();
  initFakeForms();
  initEmailForms();
  initCalendar();
});

/* ---------- Mobile menu ---------- */
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---------- Countdown to the next event ----------
   Runs with a placeholder date until cms.js re-calls it with the real
   next event from Sanity: initCountdown("2026-12-01T18:00", "Event name")
*/
function initCountdown(dateString, eventName) {
  const box = document.querySelector("[data-countdown]");
  if (!box) return;

  // PLACEHOLDER DATE – replaced automatically once the CMS is connected
  const targetDate = new Date(dateString || "2026-10-17T18:00:00");

  if (eventName) {
    const nameEl = box.querySelector(".event-name");
    if (nameEl) nameEl.textContent = eventName;
    const note = box.querySelector(".placeholder-note");
    if (note) note.remove();
  }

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
        '<p class="event-name">The event has started – see you there! 🎉</p>';
      clearInterval(window.__aqtiersCountdownTimer);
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

  if (window.__aqtiersCountdownTimer) clearInterval(window.__aqtiersCountdownTimer);
  tick();
  window.__aqtiersCountdownTimer = setInterval(tick, 1000);
}

/* ---------- Forms (newsletter/contact prototypes) ----------
   UI-only: prevents the real submit and shows a confirmation instead.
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

/* ---------- Forms that email their submission via Web3Forms ----------
   Used by the "Ask us" question box. Needs a real access key from
   web3forms.com pasted into the form's hidden "access_key" field before
   this actually sends anything.
*/
function initEmailForms() {
  document.querySelectorAll("form[data-web3forms]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const successBox = form.parentElement.querySelector(".form-success");
      const submitBtn = form.querySelector('button[type="submit"]');
      const accessKey = form.querySelector('input[name="access_key"]')?.value;

      if (!accessKey || accessKey.startsWith("PASTE_")) {
        alert("Not connected yet: paste a real Web3Forms access key into this form's access_key field first.");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        const result = await response.json();

        if (result.success) {
          if (successBox) successBox.classList.add("visible");
          form.reset();
        } else {
          alert("Something went wrong sending your message. Please try again.");
        }
      } catch (err) {
        alert("Something went wrong sending your message. Please try again.");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  });
}

/* ---------- Simple month calendar ----------
   Renders with sample events until cms.js re-calls it with real events
   from Sanity: initCalendar({ "2026-12-01": "Event name", ... })
*/
function initCalendar(eventsMap) {
  const grid = document.querySelector("[data-calendar-grid]");
  const label = document.querySelector("#calendar-month-label");
  if (!grid || !label) return;

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const today = new Date();
  let events = eventsMap;

  if (!events) {
    // PLACEHOLDER: sample events – replaced automatically once the CMS is connected
    events = {};
    const sample1 = new Date(today.getFullYear(), today.getMonth(), 12);
    const sample2 = new Date(today.getFullYear(), today.getMonth(), 22);
    events[formatKey(sample1)] = "Sample event (placeholder)";
    events[formatKey(sample2)] = "Sample event (placeholder)";
  } else {
    const note = document.querySelector(".calendar-wrapper .placeholder-note");
    if (note) note.remove();
  }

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
    // Monday as the first day of the week (0 = Monday ... 6 = Sunday)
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

  // onclick (not addEventListener) so re-initializing never doubles the handlers
  const prevBtn = document.querySelector("#calendar-prev");
  const nextBtn = document.querySelector("#calendar-next");
  if (prevBtn) {
    prevBtn.onclick = () => {
      viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
      render();
    };
  }
  if (nextBtn) {
    nextBtn.onclick = () => {
      viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
      render();
    };
  }

  render();
}
