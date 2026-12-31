// Sets the colour theme before first paint to avoid a flash.
// A saved choice wins; otherwise the visitor's OS preference is used.
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem("theme"); // can throw when storage is blocked
  } catch (e) {}
  var theme = saved;
  if (theme !== "light" && theme !== "dark") {
    try {
      theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch (e) {
      theme = "dark";
    }
  }
  document.documentElement.setAttribute("data-theme", theme);
})();
