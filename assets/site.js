(function () {
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Floating paw prints in the background.
  var paws = document.querySelector(".paws");
  if (paws && !reduced) {
    for (var i = 0; i < 9; i++) {
      var p = document.createElement("i");
      var size = 14 + Math.random() * 18;
      p.style.left = Math.random() * 100 + "%";
      p.style.width = p.style.height = size + "px";
      p.style.animationDuration = 14 + Math.random() * 14 + "s";
      p.style.animationDelay = -Math.random() * 28 + "s";
      p.style.setProperty("--r", (Math.random() * 60 - 30) + "deg");
      paws.appendChild(p);
    }
  }

  // A paw print pops wherever you tap (not on buttons).
  if (!reduced) {
    document.addEventListener("pointerdown", function (e) {
      if (e.target.closest("a, button")) return;
      var t = document.createElement("div");
      t.className = "tap-paw";
      t.style.left = e.clientX + "px";
      t.style.top = e.clientY + "px";
      t.style.setProperty("--r", (Math.random() * 50 - 25) + "deg");
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 950);
    });
  }

  // Share button: native share sheet on phones, copy-to-clipboard elsewhere.
  var toast = document.querySelector(".toast");
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, 1800);
  }
  var share = document.querySelector("[data-share]");
  if (share) {
    share.addEventListener("click", function () {
      var url = share.getAttribute("data-share") || location.href;
      if (navigator.share) {
        navigator.share({ title: document.title, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () { showToast("Link copied"); });
      }
    });
  }

  // 18+ gate (only on pages that have one). Remembered per browser.
  var gate = document.querySelector(".gate");
  if (!gate) return;
  var KEY = "zex-18-ok";
  gate.querySelector("[data-confirm]").addEventListener("click", function () {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    document.documentElement.classList.add("unlocked");
  });
})();

// Featured card: hides itself after its data-until date (YYYY-MM-DD).
(function () {
  var f = document.querySelector(".featured[data-until]");
  if (!f) return;
  var until = new Date(f.getAttribute("data-until") + "T23:59:59");
  if (!isNaN(until) && new Date() > until) f.hidden = true;
})();

// LIVE badge: checks Twitch; TikTok is marked live at the same time.
(function () {
  var els = document.querySelectorAll("[data-live]");
  if (!els.length || !window.fetch) return;
  function check() {
    fetch("https://decapi.me/twitch/uptime/zexoreus", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) {
        var live = /\b\d+\s+(second|minute|hour|day)s?\b/i.test(t) && !/offline|error|not found/i.test(t);
        els.forEach(function (el) {
          el.classList.toggle("is-live", live);
          var liveHref = el.getAttribute("data-live-href");
          if (liveHref) {
            if (!el.dataset.normalHref) el.dataset.normalHref = el.getAttribute("href");
            el.setAttribute("href", live ? liveHref : el.dataset.normalHref);
          }
        });
      })
      .catch(function () {});
  }
  check();
  setInterval(function () { if (!document.hidden) check(); }, 120000);
})();

// QR page: keep the screen awake while it's showing.
(function () {
  if (!document.querySelector(".qr-page") || !("wakeLock" in navigator)) return;
  function lock() { navigator.wakeLock.request("screen").catch(function () {}); }
  lock();
  document.addEventListener("visibilitychange", function () { if (!document.hidden) lock(); });
})();
