/* Tells the Study Hub how tall this lab is. */
(function () {
  if (window.parent === window || typeof ResizeObserver === "undefined") return;
  function post() {
    var height = Math.ceil(document.body.getBoundingClientRect().height);
    window.parent.postMessage({ type: "studyhub-height", height: height }, "*");
  }
  new ResizeObserver(post).observe(document.body);
  window.addEventListener("load", post);
})();
