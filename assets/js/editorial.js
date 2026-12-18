(function () {
  function initEditorialNavigation() {
    var nav = document.getElementById("site-nav");
    if (!nav) return;

    var button = nav.querySelector("button");
    var hiddenLinks = nav.querySelector(".hidden-links");
    if (!button || !hiddenLinks) return;

    function updateButtonState() {
      var isOpen = !hiddenLinks.classList.contains("hidden");
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
      button.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    }

    updateButtonState();

    var observer = new MutationObserver(updateButtonState);
    observer.observe(button, { attributes: true, attributeFilter: ["class"] });
    observer.observe(hiddenLinks, { attributes: true, attributeFilter: ["class"] });
  }

  function initNewsScroll() {
    var list = document.querySelector(".news-scroll > .news-list");
    var visibleCount = 5;
    if (!list || list.children.length <= visibleCount) return;

    // Measure the first five entries again when text wraps or fonts load.
    function updateHeight() {
      var next = list.children[visibleCount];
      var height = next.getBoundingClientRect().top - list.getBoundingClientRect().top;
      list.parentElement.style.setProperty("--news-height", height + "px");
    }

    updateHeight();
    window.addEventListener("resize", updateHeight);
    if (window.ResizeObserver) {
      var observer = new ResizeObserver(updateHeight);
      for (var i = 0; i < visibleCount; i++) observer.observe(list.children[i]);
    } else {
      window.addEventListener("load", updateHeight);
    }
  }

  function init() {
    initEditorialNavigation();
    initNewsScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
