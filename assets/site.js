/* Adlai College Benchmark Project: shared page script.
   1. Canvas view: add ?embed=1 to any page address to hide the site menu,
      sidebar, and Previous / Next buttons (Canvas provides its own).
   2. Submit links: paste each module's Canvas assignment address below.
      Until a link is pasted, the page shows a plain "submit in Canvas" line instead of a button. */
const CANVAS_ASSIGNMENTS = {
  1: "", // e.g. "https://canvas.example.edu/courses/123/assignments/456"
  2: "",
  3: "",
  4: ""
};

(function () {
  var embed = new URLSearchParams(location.search).has("embed");
  if (embed) {
    document.documentElement.classList.add("embed");
    // Keep the Canvas view when following links inside the site.
    // Links to other site pages open in a new tab, so students keep their place in Canvas
    // and the linked page starts at the top. Canvas's own Next button moves between pages.
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!h || /^(https?:|mailto:|#)/.test(h) || a.hasAttribute("download") || /\.(docx|csv|pdf)$/i.test(h)) return;
      var parts = h.split("#");
      a.setAttribute("href", parts[0] + (parts[0].indexOf("?") > -1 ? "&" : "?") + "embed=1" + (parts[1] ? "#" + parts[1] : ""));
      a.target = "_blank";
      a.rel = "noopener";
    });
    // Ask Canvas to fit the frame to the page height (works in Canvas in a browser).
    if (window.parent !== window) {
      var tell = function () {
        window.parent.postMessage(JSON.stringify({ subject: "lti.frameResize", height: document.documentElement.scrollHeight }), "*");
      };
      new ResizeObserver(tell).observe(document.body);
      window.addEventListener("load", tell);
      // Ask Canvas to scroll its page back to the top when a page loads in the frame.
      window.parent.postMessage(JSON.stringify({ subject: "lti.scrollToTop" }), "*");
    }
  }
  // Submit in Canvas buttons
  document.querySelectorAll("[data-submit]").forEach(function (box) {
    var url = CANVAS_ASSIGNMENTS[box.getAttribute("data-submit")];
    var btn = box.querySelector("a.btn.alt");
    if (url && btn) { btn.href = url; btn.target = "_top"; }
    else box.classList.add("nolink");
  });
})();
