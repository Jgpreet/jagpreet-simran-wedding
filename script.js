/* Site logic. You should not need to edit this file.
   All words, dates and venues live in content.js. */
(function () {
  "use strict";
  var C = CONTENT;
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- Fill in the text ---------- */
  document.title = C.pageTitle;
  $("hero-small").textContent = C.hero.smallLine;
  $("hero-names").textContent = C.hero.names;
  $("hero-under").textContent = C.hero.underNames;
  $("hero-date").textContent = C.hero.dateLine;
  $("hero-scroll").textContent = C.hero.scrollHint;

  var B = C.blessings;
  $("bl-heading").textContent = B.heading;
  B.grandparents.forEach(function (g) { $("bl-grandparents").appendChild(el("p", "", g)); });
  $("bl-parents").textContent = B.parentsLine;
  $("bl-groom").textContent = B.groom;
  $("bl-joiner").textContent = B.joiner;
  $("bl-bride").textContent = B.bride;
  $("bl-bride-parents").textContent = B.brideParents;
  $("bl-closing").textContent = B.closing;

  /* ---------- Countdown (correct in every timezone) ---------- */
  var target = new Date(C.countdown.target).getTime();
  $("cd-heading").textContent = C.countdown.heading;
  var nums = C.countdown.labels.map(function (label) {
    var box = el("div", "cd-box");
    var n = el("span", "cd-num", "0");
    box.appendChild(n);
    box.appendChild(el("span", "cd-label", label));
    $("cd-grid").appendChild(box);
    return n;
  });
  function tick() {
    var left = target - Date.now();
    if (left <= 0) {
      $("cd-grid").hidden = true;
      $("cd-heading").hidden = true;
      $("cd-done").textContent = C.countdown.afterMessage;
      $("cd-done").hidden = false;
      clearInterval(timer);
      return;
    }
    var s = Math.floor(left / 1000);
    var parts = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    parts.forEach(function (v, i) { nums[i].textContent = v; });
  }
  var timer = setInterval(tick, 1000);
  tick();

  /* ---------- Events ---------- */
  var ICONS = {
    flower: '<circle cx="12" cy="12" r="2.6"/><path d="M12 2.5c2 2.2 2 4.6 0 6.9-2-2.3-2-4.7 0-6.900zM12 21.500c-2-2.2-2-4.6 0-6.9 2 2.3 2 4.7 0 6.900zM2.5 12c2.2-2 4.6-2 6.9 0-2.3 2-4.7 2-6.9 0zM21.5 12c-2.2 2-4.6 2-6.9 0 2.3-2 4.7-2 6.9 0z"/>',
    lamp: '<path d="M12 3c1.8 2.2 2.6 3.7 2.6 5a2.6 2.6 0 0 1-5.2 0c0-1.3.800-2.8 2.6-5z"/><path d="M4 13h16c0 3.9-3.6 7-8 7s-8-3.1-8-7z"/>',
    rings: '<circle cx="9" cy="13.5" r="5.5"/><circle cx="15" cy="13.5" r="5.5"/><path d="M9 8 7.5 4.500h3zM15 8l-1.5-3.500h3z"/>',
    star: '<path d="M12 2.5 14 10l7.5 2-7.5 2-2 7.5-2-7.500L2.5 12 10 10z"/>'
  };
  function mapLink(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function icsStamp(iso) {
    return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  function icsEscape(t) { return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  function icsLink(ev) {
    var lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Jagpreet Simran Wedding//EN", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:" + ev.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-2027@jagpreet-simran-wedding",
      "DTSTAMP:" + icsStamp(new Date().toISOString()),
      "DTSTART:" + icsStamp(ev.start)
    ];
    if (ev.end) lines.push("DTEND:" + icsStamp(ev.end));
    lines.push("SUMMARY:" + icsEscape(ev.name + " · " + C.hero.names));
    lines.push("LOCATION:" + icsEscape(ev.venue));
    if (ev.extra) lines.push("DESCRIPTION:" + icsEscape(ev.extra.text + "\n" + ev.extra.schedule.join("\n")));
    lines.push("END:VEVENT", "END:VCALENDAR");
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
  }
  function button(label, href, solid, download) {
    var a = el("a", "btn" + (solid ? " solid" : ""), label);
    a.href = href;
    if (download) { a.setAttribute("download", download); }
    else { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  $("ev-heading").textContent = C.eventsHeading;
  C.events.forEach(function (ev) {
    var card = el("article", "event-card reveal");
    var svg = '<svg class="event-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">' + (ICONS[ev.icon] || ICONS.star) + "</svg>";
    card.insertAdjacentHTML("beforeend", svg);
    card.appendChild(el("h3", "", ev.name));
    card.appendChild(el("p", "event-date", ev.date));
    card.appendChild(el("p", "event-time", ev.time));
    card.appendChild(el("p", "event-venue", ev.venue));

    if (ev.extra) {
      var x = el("div", "event-extra");
      x.appendChild(el("p", "", ev.extra.text));
      var ul = el("ul");
      ev.extra.schedule.forEach(function (s) { ul.appendChild(el("li", "", s)); });
      x.appendChild(ul);
      if (ev.extra.mapSearch) {
        var xr = el("div", "btn-row");
        var xm = button(C.mapButton, mapLink(ev.extra.mapSearch), true);
        xm.setAttribute("aria-label", C.mapButton + ": " + ev.extra.mapSearch);
        xr.appendChild(xm);
        x.appendChild(xr);
      }
      card.appendChild(x);
    }

    var row = el("div", "btn-row");
    var q = ev.mapSearch;
    if (q) {
      var m = button(C.mapButton, mapLink(q), true);
      m.setAttribute("aria-label", C.mapButton + ": " + q);
      row.appendChild(m);
    }
    var cal = button(C.calendarButton, icsLink(ev), false, ev.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".ics");
    cal.setAttribute("aria-label", C.calendarButton + ": " + ev.name);
    row.appendChild(cal);
    card.appendChild(row);
    $("ev-list").appendChild(card);
  });

  /* ---------- Gentle reveal on scroll ---------- */
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(function (i) { i.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  }
})();
