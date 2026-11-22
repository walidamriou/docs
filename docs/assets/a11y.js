(function () {
  var KEY = "a11y-prefs";
  var T = {
    en: { btn: "Accessibility", title: "Accessibility options", inc: "Larger text", dec: "Smaller text", contrast: "High contrast", dys: "Readable font", links: "Underline links", motion: "Reduce motion", reset: "Reset", close: "Close" },
    ar: { btn: "إمكانية الوصول", title: "خيارات إمكانية الوصول", inc: "تكبير الخط", dec: "تصغير الخط", contrast: "تباين عالٍ", dys: "خط مقروء", links: "تسطير الروابط", motion: "تقليل الحركة", reset: "إعادة ضبط", close: "إغلاق" },
    fr: { btn: "Accessibilité", title: "Options d'accessibilité", inc: "Texte plus grand", dec: "Texte plus petit", contrast: "Contraste élevé", dys: "Police lisible", links: "Souligner les liens", motion: "Réduire les animations", reset: "Réinitialiser", close: "Fermer" }
  };
  var d = { size: 100, contrast: false, dys: false, links: false, motion: false };
  var p = Object.assign({}, d);
  try { Object.assign(p, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function apply() {
    var h = document.documentElement;
    h.style.fontSize = p.size === 100 ? "" : (p.size * 1.375) + "%";
    h.classList.toggle("a11y-contrast", p.contrast);
    h.classList.toggle("a11y-dys", p.dys);
    h.classList.toggle("a11y-links", p.links);
    h.classList.toggle("a11y-motion", p.motion);
    document.querySelectorAll("#a11y-panel [data-k]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(!!p[b.dataset.k]));
    });
  }
  function build() {
    if (document.getElementById("a11y-btn")) return;
    var t = T[document.documentElement.lang] || T.en;
    var header = document.querySelector(".md-header__inner");
    if (!header) return;
    var btn = document.createElement("button");
    btn.id = "a11y-btn"; btn.type = "button"; btn.className = "md-header__button a11y-btn";
    btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "a11y-panel"); btn.title = t.btn; btn.setAttribute("aria-label", t.btn);
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4m9 7h-6v13h-2v-6h-2v6H9V9H3V7h18z"/></svg>';
    var anchor = header.querySelector(".md-search") || null;
    header.insertBefore(btn, anchor);
    var panel = document.createElement("div");
    panel.id = "a11y-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", t.title); panel.hidden = true;
    panel.innerHTML = "<h2>" + t.title + "</h2>" +
      '<button type="button" data-a="inc">A+ ' + t.inc + "</button>" +
      '<button type="button" data-a="dec">A− ' + t.dec + "</button>" +
      '<button type="button" data-k="contrast" aria-pressed="false">' + t.contrast + "</button>" +
      '<button type="button" data-k="dys" aria-pressed="false">' + t.dys + "</button>" +
      '<button type="button" data-k="links" aria-pressed="false">' + t.links + "</button>" +
      '<button type="button" data-k="motion" aria-pressed="false">' + t.motion + "</button>" +
      '<button type="button" data-a="reset">' + t.reset + "</button>" +
      '<button type="button" data-a="close">' + t.close + "</button>";
    document.body.appendChild(panel);
    function open(o) { panel.hidden = !o; btn.setAttribute("aria-expanded", String(o)); if (o) panel.querySelector("button").focus(); else btn.focus(); }
    btn.addEventListener("click", function () { open(panel.hidden); });
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.k) p[b.dataset.k] = !p[b.dataset.k];
      else if (b.dataset.a === "inc") p.size = Math.min(160, p.size + 10);
      else if (b.dataset.a === "dec") p.size = Math.max(80, p.size - 10);
      else if (b.dataset.a === "reset") p = Object.assign({}, d);
      else if (b.dataset.a === "close") { open(false); return; }
      save(); apply();
    });
    apply();
  }
  apply();
  if (window.document$) window.document$.subscribe(build); else document.addEventListener("DOMContentLoaded", build);
})();
