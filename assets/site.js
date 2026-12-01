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
