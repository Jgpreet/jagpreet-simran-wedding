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

  /* ---------- Opening page: touch to continue ---------- */
  (function () {
    var hero = document.querySelector(".hero.art"), prompt = $("tap-prompt"), start = $("start");
    if (!hero || !prompt || !start) return;
    prompt.textContent = C.hero.tapPrompt;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var gliding = false;
    function glide() {
      var root = document.documentElement;
      var from = window.pageYOffset, to = from + start.getBoundingClientRect().top;
      if (calm || !window.requestAnimationFrame) { window.scrollTo(0, to); return; }
      if (gliding) return;
      gliding = true;
      var t0 = null, dur = 1900;
      root.style.scrollBehavior = "auto";
      function stop() { gliding = false; root.style.scrollBehavior = ""; }
      function step(now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / dur);
        var e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        window.scrollTo(0, from + (to - from) * e);
        if (p < 1 && gliding) requestAnimationFrame(step); else stop();
      }
      ["wheel", "touchmove"].forEach(function (n) { window.addEventListener(n, function () { gliding = false; }, { passive: true, once: true }); });
      requestAnimationFrame(step);
    }
    hero.addEventListener("click", glide);
  })();

  var B = C.blessings;
  $("bl-heading").textContent = B.heading;
  B.grandparents.concat([B.parents]).forEach(function (g, i) {
    if (i > 0 && i < B.grandparents.length) $("bl-grandparents").appendChild(el("p", "and-line", B.and));
    $("bl-grandparents").appendChild(el("p", "", g));
  });
  $("bl-parents").textContent = B.parentsLine;
  $("bl-groom").textContent = B.groom;
  $("bl-joiner").textContent = B.joiner;
  $("bl-bride").textContent = B.bride;
  $("bl-bride-parents").textContent = B.brideParents;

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

  /* ---------- Winter Advisory ---------- */
  var W = C.winter;
  $("wi-heading").textContent = W.heading;
  $("wi-sub").textContent = W.subheading;
  W.stats.forEach(function (st) {
    var box = el("div", "stat");
    box.appendChild(el("span", "stat-label", st.label));
    box.appendChild(el("span", "stat-value", st.value));
    if (st.after) box.appendChild(el("span", "stat-after", st.after));
    $("wi-stats").appendChild(box);
  });
  W.highlight.forEach(function (line) { $("wi-highlight").appendChild(el("div", "", line)); });
  W.tips.forEach(function (t) {
    var li = el("li", "reveal");
    li.appendChild(el("strong", "", t.title));
    li.appendChild(document.createTextNode(" " + t.text));
    $("wi-tips").appendChild(li);
  });

  /* ---------- Stay with us ---------- */
  $("st-heading").textContent = C.stay.heading;
  $("st-text").textContent = C.stay.text;

  /* ---------- RSVP ---------- */
  var R = C.rsvp;
  $("rs-heading").textContent = R.heading;
  $("rs-by").textContent = R.replyBy;
  var msLeft = new Date(R.deadline).getTime() - Date.now();
  if (msLeft <= 0) {
    $("rs-left").textContent = R.afterDeadline;
    $("rs-button").hidden = true;
  } else {
    var days = Math.ceil(msLeft / 86400000);
    $("rs-left").textContent = days === 1 ? R.daysLeftOne : R.daysLeftMany.replace("{number}", days);
    $("rs-button").textContent = R.button;
    $("rs-button").href = R.formLink;
  }

  /* ---------- Footer ---------- */
  $("ft-1").textContent = C.footer.line1;
  $("ft-2").textContent = C.footer.line2;

  /* ---------- Music ----------
     Phones only allow sound after a tap, so the gurbani starts
     the first time the guest taps anywhere on the page. */
  (function () {
    var M = C.music, btn = $("music-btn"), label = $("music-label"), icon = $("music-icon");
    var PLAY = "M8 5v14l11-7z", PAUSE = "M6 5h4v14H6zM14 5h4v14h-4z";
    var audio = null, autoStarted = false;
    function show() {
      var playing = audio && !audio.paused;
      label.textContent = playing ? M.pause : M.play;
      icon.setAttribute("d", playing ? PAUSE : PLAY);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
    }
    function firstTap(e) {
      if (autoStarted || !audio) return;
      if (e && e.target && e.target.closest && e.target.closest("#music-btn")) return;
      audio.play().then(function () { autoStarted = true; stopListening(); }).catch(function () {});
    }
    var EVENTS = ["click", "touchend", "keydown"];
    function stopListening() { EVENTS.forEach(function (n) { document.removeEventListener(n, firstTap); }); }
    fetch(M.file, { method: "HEAD" }).then(function (r) {
      if (!r.ok) return;
      audio = new Audio();
      audio.preload = "none";
      audio.src = M.file;
      audio.addEventListener("play", show);
      audio.addEventListener("pause", show);
      audio.addEventListener("ended", show);
      btn.hidden = false;
      show();
      btn.addEventListener("click", function () {
        autoStarted = true; stopListening();
        if (audio.paused) audio.play().catch(function () {}); else audio.pause();
      });
      EVENTS.forEach(function (n) { document.addEventListener(n, firstTap); });
    }).catch(function () {});
  })();

  /* ---------- Opening picture ---------- */
  if (window.HERO_IMAGE) {
    document.documentElement.style.setProperty("--hero-img", 'url("' + window.HERO_IMAGE + '")');
  }

  /* ---------- Falling petals ---------- */
  (function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = ["#233E9A", "#C2A15A", "#8FA9D6", "#FFFDF8", "#F2A541", "#5B7BD5"];
    var layer = el("div", "petals");
    layer.setAttribute("aria-hidden", "true");
    var count = window.innerWidth < 700 ? 16 : 30;
    for (var i = 0; i < count; i++) {
      var p = el("span", "petal");
      var size = 8 + Math.random() * 9;
      p.style.left = (Math.random() * 100) + "%";
      p.style.width = size + "px";
      p.style.height = (size * 0.7) + "px";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--sway", (Math.random() * 120 - 60) + "px");
      p.style.animationDuration = (9 + Math.random() * 9) + "s";
      p.style.animationDelay = (-Math.random() * 18) + "s";
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
  })();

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
