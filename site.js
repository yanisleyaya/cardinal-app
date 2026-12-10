// Propose le bon téléchargement selon le système du visiteur.
(function () {
  var base = "https://github.com/yanisleyaya/cardinal-app/releases/latest/download/";
  var files = {
    windows: { label: "Télécharger pour Windows", file: "Cardinal-Setup-3.0.exe", other: "Aussi pour macOS et Linux" },
    mac: { label: "macOS : bientôt disponible", file: null, other: "Disponible pour Windows et Linux" },
    linux: { label: "Télécharger pour Linux", file: "Cardinal-3.0.0-x86_64.AppImage", other: "Aussi pour Windows et macOS" }
  };
  var p = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "").toLowerCase();
  var os = /win/.test(p) ? "windows" : /mac|iphone|ipad/.test(p) ? "mac" : /linux|x11|cros/.test(p) ? "linux" : null;
  if (!os) return;
  var main = document.getElementById("dl-main");
  if (main) {
    main.href = files[os].file ? base + files[os].file : "#telecharger";
    document.getElementById("dl-main-label").textContent = files[os].label;
    document.getElementById("dl-other").textContent = files[os].other;
  }
  var card = document.querySelector('.dl .card[data-os="' + os + '"]');
  if (card) card.classList.add("mine");
})();

// Documentation : surligne la rubrique en cours de lecture dans le sommaire.
(function () {
  var links = document.querySelectorAll(".docs aside a[href^='#']");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && byId[e.target.id]) {
        links.forEach(function (a) { a.classList.remove("on"); });
        byId[e.target.id].classList.add("on");
      }
    });
  }, { rootMargin: "-80px 0px -70% 0px" });
  Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
})();
