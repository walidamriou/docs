// Open external links (http/https to another site) in a new tab.
(function () {
  function run() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (!/^https?:/i.test(a.getAttribute("href"))) return;
      if (a.origin === location.origin && location.protocol !== "file:") return;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if (!a.title) a.title = "Opens in a new tab";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
