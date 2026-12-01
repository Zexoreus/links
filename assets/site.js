(function () {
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
  function unlock() { document.documentElement.classList.add("unlocked"); }
  try { if (localStorage.getItem(KEY) === "1") unlock(); } catch (e) {}
  var yes = gate.querySelector("[data-confirm]");
  yes.addEventListener("click", function () {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    unlock();
  });
})();
