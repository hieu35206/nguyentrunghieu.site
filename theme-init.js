(function () {
  try {
    if (localStorage.getItem("nth_studio_theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) {
    /* Ignore storage access errors in restricted contexts */
  }
})();
