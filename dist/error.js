(() => {
  "use strict";

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(any-pointer: fine)");
  const assets = new URL("assets/", document.currentScript.src);

  function revealWords() {
    let order = 0;
    document.querySelectorAll("[data-reveal]").forEach((line) => {
      const text = line.textContent.trim();
      const readable = document.createElement("span");
      readable.className = "sr-only";
      readable.textContent = text;
      const visual = document.createElement("span");
      visual.setAttribute("aria-hidden", "true");
      text.split(/\s+/).forEach((word, i) => {
        const mask = document.createElement("span");
        mask.className = "reveal-mask";
        const character = document.createElement("span");
        character.className = "reveal-word";
        character.style.setProperty("--word", order++);
        character.textContent = word;
        mask.append(character);
        if (i) visual.append(" ");
        visual.append(mask);
      });
      line.replaceChildren(readable, visual);
    });
  }

  // Raster propio en píxeles: el mismo dibujo se conserva al esquivar el cursor.
  const glyphs = {
    0: [
      ".#####.", "##...##", "##...##", "##..###", "##.#.##",
      "###..##", "##...##", "##...##", ".#####.",
    ],
    3: [
      "######.", ".....##", ".....##", "...###.", ".....##",
      ".....##", ".....##", "##...##", ".#####.",
    ],
    4: [
      "....##.", "...###.", "..#.##.", ".#..##.", "##..##.",
      "#######", "....##.", "....##.", "....##.",
    ],
    5: [
      "#######", "##.....", "##.....", "######.", ".....##",
      ".....##", ".....##", "##...##", ".#####.",
    ],
  };

  function particleNumber() {
    const digits = document.querySelector(".error-digits");
    const canvas = document.querySelector(".error-particles");
    const context = canvas?.getContext("2d");
    if (!digits || !context) return;
    const code = [...digits.textContent.trim()].map((digit) => glyphs[digit]);
    if (code.some((glyph) => !glyph)) return;
    const heading = digits.parentElement;
    const palette = ["#5cf000", "#77ff3d", "#8dff55", "#aaff78", "#c5ff9f"];
    const pointer = { x: Infinity, y: Infinity };
    const columns = code.length * 9 - 2;
    let width, height, size, radius, points = [], frame = 0;

    function tick() {
      frame = 0;
      if (reduced.matches) return;
      context.clearRect(0, 0, width, height);
      let moving = false;
      for (const p of points) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const push = distance < radius ? (radius - distance) * 0.4 : 0;
        const tx = push ? (distance ? dx / distance : 1) * push : 0;
        const ty = push ? (distance ? dy / distance : -1) * push : 0;
        p.ox += (tx - p.ox) * 0.19;
        p.oy += (ty - p.oy) * 0.19;
        moving ||= Math.abs(tx - p.ox) + Math.abs(ty - p.oy) > 0.12;
        context.fillStyle = p.color;
        const pixel = size * (push > 0.3 ? 0.81 : 1.03);
        context.fillRect(p.x + p.ox, p.y + p.oy, pixel, pixel);
      }
      if (moving) frame = requestAnimationFrame(tick);
    }

    function layout() {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer.x = pointer.y = Infinity;
      heading.classList.remove("particles-ready");
      if (reduced.matches) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Dejamos aire dentro del lienzo para que las partículas no se corten.
      const cell = Math.min(width * 0.9 / columns, height * 0.77 / 9);
      const left = (width - columns * cell) / 2;
      const top = (height - 9 * cell) / 2;
      size = cell / 3;
      radius = Math.max(24, cell * 5);
      points = [];
      code.forEach((glyph, index) => {
        glyph.forEach((row, y) => [...row].forEach((mark, x) => {
          if (mark !== "#") return;
          for (let py = 0; py < 3; py++) {
            for (let px = 0; px < 3; px++) {
              const shade = Math.min(4, Math.max(0, 4 - Math.floor(y / 2.1) - (px === py ? 1 : 0)));
              points.push({
                x: left + (index * 9 + x) * cell + px * size,
                y: top + y * cell + py * size,
                ox: 0, oy: 0, color: palette[shade],
              });
            }
          }
        }));
      });
      tick();
      heading.classList.add("particles-ready");
    }

    function settle() {
      pointer.x = pointer.y = Infinity;
      if (!frame && points.length && !reduced.matches) frame = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", (event) => {
      if (!fine.matches || reduced.matches || event.pointerType !== "mouse" || !points.length) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < -radius || y < -radius || x > width + radius || y > height + radius) {
        if (pointer.x !== Infinity) settle();
        return;
      }
      pointer.x = x;
      pointer.y = y;
      if (!frame) frame = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", settle);
    window.addEventListener("blur", settle);
    new ResizeObserver(layout).observe(heading);
    reduced.addEventListener("change", layout);
    layout();
  }

  function cursorTrail() {
    const stickers = ["gamepad", "joystick", "code", "heart"];
    const layer = document.createElement("div");
    layer.className = "error-trail";
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer);
    let count = 0;
    let lastX = Infinity, lastY = Infinity, lastTime = -Infinity;

    window.addEventListener("pointermove", (event) => {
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
    }, { passive: true });
    reduced.addEventListener("change", () => layer.replaceChildren());
  }

  if (!reduced.matches) revealWords();
  particleNumber();
  cursorTrail();
})();
