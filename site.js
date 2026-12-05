// 言語の切り替え（英語 / 日本語）。選んだ言語はこのブラウザにだけ覚える。
(function () {
  var root = document.documentElement;
  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var buttons = document.querySelectorAll(".lang [data-set]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set") === lang ? "true" : "false");
    }
  }
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest(".lang [data-set]");
    if (!button) return;
    var lang = button.getAttribute("data-set");
    try { localStorage.setItem("lang", lang); } catch (e) {}
    apply(lang);
  });
  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-lang") || "en");
    var year = document.querySelectorAll("[data-year]");
    for (var i = 0; i < year.length; i++) year[i].textContent = String(new Date().getFullYear());
  });
})();
