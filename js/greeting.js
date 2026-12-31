/* =====================================================================
   NEW YEAR 2027 GREETING WINDOW (home pages only)
   Opens once per browser session, and stops by itself after END.
   Preview at any time by adding ?greeting=1 to the home page address.
   To remove it: delete the greeting.js line from index.html and ar/index.html.
   ===================================================================== */
(function () {
  "use strict";
  var END = Date.parse("2027-01-08T00:00:00+03:00"); // last day shown: 7 January, Riyadh time
  var KEY = "fp-greeting-2027";
  var preview = /[?&]greeting=1(&|$)/.test(location.search);

  if (!preview) {
    if (Date.now() >= END) return;
    // Visitors sent to a section or to the quote form go straight there.
    if (location.hash || /[?&]product=/.test(location.search)) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
    } catch (e) { /* storage blocked: still show the greeting */ }
  }

  var AR = document.documentElement.lang === "ar";
  var ROOT = AR ? "../" : "";
  var ENTER = AR ? "متابعة التصفح" : "Continue browsing";
  var CLOSE = AR ? "إغلاق" : "Close";

  var css = document.createElement("style");
  css.textContent =
    ".ny{position:fixed;inset:0;z-index:2000;display:flex;padding:16px;background:rgba(6,20,37,.55);overflow:auto;outline:0;animation:ny-in .3s ease-out}" +
    ".ny.out{opacity:0;transition:opacity .25s}" +
    ".ny-win{position:relative;margin:auto;width:min(100%,620px);border-radius:18px;overflow:hidden;background:#0b2a4a;box-shadow:0 24px 70px rgba(0,0,0,.45)}" +
    ".ny-stage{position:relative;display:flex;flex-direction:column;align-items:center;gap:26px;padding:76px 20px 40px;overflow:hidden}" +
    ".ny-art{position:relative;display:block;width:min(78%,440px);height:auto;aspect-ratio:980/580}" +
    ".ny-enter{position:relative;border:0;border-radius:10px;background:#fe8800;color:#0b2a4a;font:700 1.05rem/1.4 var(--font);padding:11px 28px;cursor:pointer}" +
    ".ny-enter:hover{background:#ffa640}" +
    ".ny-x{position:absolute;z-index:1;top:12px;inset-inline-end:12px;width:44px;height:44px;border:0;border-radius:50%;background:#123a63;color:#fff;font:400 1.7rem/1 Arial,sans-serif;cursor:pointer}" +
    ".ny-x:hover{background:#1b4d80}" +
    ".ny button:focus-visible{outline:3px solid #fff;outline-offset:3px}" +
    ".ny-foot{flex:none;background:#fff;color:#0b2a4a;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 24px;font-weight:600;direction:ltr}" +
    ".ny-foot img{width:120px;height:auto}" +
    ".ny-foot span{font-size:.9rem}" +
    ".ny-p{position:absolute;animation:ny-fall .9s cubic-bezier(.2,.7,.3,1) backwards}" +
    "@keyframes ny-in{from{opacity:0}}" +
    "@keyframes ny-fall{from{opacity:0;translate:0 -140px}}" +
    "@media (max-height:480px){.ny-win{width:min(100%,480px)}.ny-stage{padding:18px 20px 14px;gap:12px}.ny-art{width:min(60%,72vh)}.ny-foot{padding-block:6px}.ny-foot img{width:90px}}" +
    "@media (prefers-reduced-motion:reduce){.ny,.ny-p{animation:none}.ny.out{transition:none}}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.className = "ny";
  box.tabIndex = -1;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", AR ? "تهنئة العام الجديد 2027" : "New Year 2027 greeting");
  box.innerHTML =
    '<div class="ny-win"><div class="ny-stage">' +
      '<button type="button" class="ny-x" aria-label="' + CLOSE + '">&times;</button>' +
      '<img class="ny-art" src="' + ROOT + 'images/new-year-2027.svg" width="980" height="580" alt="2027 – كل عام وأنتم بخير – Happy New Year">' +
      '<button type="button" class="ny-enter">' + ENTER + "</button>" +
    "</div>" +
    '<div class="ny-foot"><img src="' + ROOT + 'images/logo.png" alt="Fineplast" width="180" height="57"><span>www.fineplastsa.com</span></div></div>';

  var others = Array.prototype.slice.call(document.body.children);
  var before = document.activeElement;
  var overflow = document.documentElement.style.overflow;
  document.body.appendChild(box);
  others.forEach(function (n) { n.inert = true; });
  document.documentElement.style.overflow = "hidden";

  var stage = box.querySelector(".ny-stage");
  var enter = box.querySelector(".ny-enter");

  // Plastic granules as confetti, kept clear of the greeting and the buttons.
  function granules(animate) {
    Array.prototype.forEach.call(stage.querySelectorAll(".ny-p"), function (n) { n.remove(); });
    var seed = 5;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var w = stage.clientWidth, h = stage.clientHeight, o = stage.getBoundingClientRect();
    var keep = Array.prototype.map.call(stage.querySelectorAll(".ny-art,button"), function (n) {
      var r = n.getBoundingClientRect();
      return [r.left - o.left - 24, r.top - o.top - 24, r.right - o.left + 24, r.bottom - o.top + 24];
    });
    var colors = ["#1593d6", "#1593d6", "#fe8800", "#fff", "#5cbcec"];
    var want = Math.min(90, Math.round(w * h / 4200)), gap = 34, done = [], frag = document.createDocumentFragment();
    for (var t = 0; t < 4000 && done.length < want; t++) {
      var x = rnd() * w, y = (1 - Math.sqrt(rnd())) * h, s = 9 + rnd() * 7;
      if (keep.some(function (k) { return x > k[0] && x < k[2] && y > k[1] && y < k[3]; })) continue;
      if (done.some(function (p) { return Math.hypot(p[0] - x, p[1] - y) < gap; })) continue;
      done.push([x, y]);
      var p = document.createElement("i");
      p.className = "ny-p";
      p.style.cssText = "left:" + (x - s / 2) + "px;top:" + (y - s * .36) + "px;width:" + s + "px;height:" + s * .72 + "px;border-radius:" + s * .3 +
        "px;background:" + colors[Math.floor(rnd() * 5)] + ";rotate:" + Math.round(rnd() * 180) + "deg;" + (animate ? "animation-delay:" + (rnd() * .7).toFixed(2) + "s" : "animation:none");
      frag.appendChild(p);
    }
    stage.insertBefore(frag, stage.firstChild);
  }
  function onResize() { granules(false); }
  function onKey(e) { if (e.key === "Escape") close(); }
  function close() {
    window.removeEventListener("resize", onResize);
    document.removeEventListener("keydown", onKey);
    others.forEach(function (n) { n.inert = false; });
    document.documentElement.style.overflow = overflow;
    if (before && before !== document.body && before.focus) before.focus({ preventScroll: true });
    box.classList.add("out");
    setTimeout(function () { box.remove(); css.remove(); }, 320);
  }
  granules(true);
  box.focus({ preventScroll: true });
  enter.addEventListener("click", close);
  box.querySelector(".ny-x").addEventListener("click", close);
  box.addEventListener("click", function (e) { if (e.target === box) close(); }); // click outside the window
  window.addEventListener("resize", onResize);
  document.addEventListener("keydown", onKey);
})();
