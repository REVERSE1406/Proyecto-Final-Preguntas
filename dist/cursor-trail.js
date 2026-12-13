(() => {
  "use strict";

  const script = document.currentScript;
  const assets = new URL("assets/", script.src);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(any-pointer: fine)");
  const stickers = ["gamepad", "joystick", "code", "heart"];
  const layer = document.createElement("div");
  layer.className = "cursor-trail";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  let enabled = false;
  let count = 0;
  let lastX = Infinity, lastY = Infinity, lastTime = -Infinity;

  function clear() {
    layer.replaceChildren();
    lastX = lastY = Infinity;
    lastTime = -Infinity;
  }

  function move(event) {
    if (reduced.matches || !fine.matches || event.pointerType !== "mouse") return;
    const x = event.clientX, y = event.clientY, time = performance.now();
    if (time - lastTime < 55 || Math.hypot(x - lastX, y - lastY) < 44) return;
    lastX = x;
    lastY = y;
    lastTime = time;
    if (layer.childElementCount >= 12) layer.firstElementChild.remove();
    const index = count++ % stickers.length;
    const image = new Image();
    image.alt = "";
    image.src = new URL(`error-${stickers[index]}.webp`, assets);
    image.style.left = `${x}px`;
    image.style.top = `${y}px`;
    layer.append(image);
    const turn = index % 2 ? 17 : -17;
    const animation = image.animate([
      { transform: `translate(-50%, -42%) rotate(${turn}deg) scale(0.65)`, opacity: 0.95 },
      { transform: `translate(-50%, -78%) rotate(${-turn}deg) scale(1)`, opacity: 0 },
    ], { duration: 720, easing: "ease-out", fill: "both" });
    animation.onfinish = () => image.remove();
  }

  function setEnabled(next) {
    if (next === enabled) return;
    enabled = next;
    if (enabled) window.addEventListener("pointermove", move, { passive: true });
    else {
      window.removeEventListener("pointermove", move);
      clear();
    }
  }

  reduced.addEventListener("change", clear);
  fine.addEventListener("change", clear);
  if (script.hasAttribute("data-enabled")) setEnabled(true);
  else window.CursorTrail = { setEnabled };
})();
