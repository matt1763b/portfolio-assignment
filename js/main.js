// Previous/next buttons for the horizontally scrolling screenshot strips.
document.querySelectorAll(".strip").forEach(function (strip) {
  var track = strip.querySelector(".shots");
  var nav = strip.querySelector(".strip-nav");
  if (!track || !nav) return;

  var prev = nav.querySelector('[data-dir="-1"]');
  var next = nav.querySelector('[data-dir="1"]');

  function update() {
    var max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 1;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= max - 1;
  }

  nav.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    var step = track.clientWidth * 0.8 * Number(button.dataset.dir);
    track.scrollBy({ left: step, behavior: "smooth" });
  });

  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});
