// Mobile menu + footer year. No tracking, no external requests.
(function () {
  var nav = document.querySelector("nav");
  var btn = document.querySelector(".menu-btn");
  if (nav && btn) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("ul a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }
  var bar = document.querySelector(".topbar");
  if (bar) {
    var onScroll = function () { bar.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  var root = document.documentElement;
  var tbtn = document.querySelector(".theme-btn");
  var meta = document.querySelector('meta[name="theme-color"]');
  function apply(dark) {
    if (dark) root.setAttribute("data-mode", "dark"); else root.removeAttribute("data-mode");
    if (tbtn) tbtn.setAttribute("aria-pressed", dark ? "true" : "false");
    if (meta) meta.setAttribute("content", dark ? "#0e1013" : "#ffffff");
  }
  apply(root.getAttribute("data-mode") === "dark");
  if (tbtn) tbtn.addEventListener("click", function () {
    var dark = root.getAttribute("data-mode") !== "dark";
    apply(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
