// Carrossel e ampliação das capturas
(() => {
  "use strict";

  const car = document.querySelector(".car"),
    track = car.querySelector(".shots"),
    slides = [...track.children],
    thumbs = [...car.querySelectorAll(".thumbs button")];
  let cur = 0;
  function mark(i) {
    cur = i;
    thumbs.forEach((t, n) => t.setAttribute("aria-current", n === i));
    document.getElementById("ctitle").textContent = thumbs[i].getAttribute("aria-label");
    document.getElementById("ccount").textContent = i + 1 + " / " + slides.length;
  }
  function go(i) {
    i = (i + slides.length) % slides.length;
    track.scrollTo({
      left: i * track.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    mark(i);
  }
  thumbs.forEach((t, n) => {
    t.firstElementChild.src = slides[n].querySelector("img").src;
    t.onclick = () => go(n);
  });
  car.querySelector(".prev").onclick = () => go(cur - 1);
  car.querySelector(".next").onclick = () => go(cur + 1);
  car.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      go(cur + (e.key === "ArrowRight" ? 1 : -1));
    }
  };
  let settle;
  track.onscroll = () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== cur) mark(i);
    }, 90);
  };
  new ResizeObserver(() => track.scrollTo({ left: cur * track.clientWidth })).observe(track);
  const zoom = document.getElementById("zoom"),
    big = zoom.querySelector("img");
  document.querySelectorAll(".shots button").forEach(
    (b) =>
      (b.onclick = () => {
        const i = b.querySelector("img");
        big.src = i.src;
        big.alt = i.alt;
        zoom.showModal();
      }),
  );
  zoom.onclick = () => zoom.close();
})();
