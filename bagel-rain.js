/**
 * Migo Bagels — Lluvia de Bagels de Diferentes Tipos (60fps Retina Canvas Engine)
 * 6 distinct, richly shaded multi-layer bagel varieties:
 *  Everything, Ajonjoli, Jalapeno & Cheddar, Salmoncito, Fresa Dulce, Amapola
 */
(() => {
  const canvas = document.getElementById("bagel-rain-canvas");
  const popLayer = document.getElementById("bagel-pop-layer");
  const dropBtn = document.getElementById("drop-bagel-btn");
  const toggleInput = document.getElementById("rain-toggle-input");
  const legendChips = document.querySelectorAll(".legend-chip");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const SPRITE_SIZE = 240;
  const HALF = SPRITE_SIZE / 2;

  const FLAVORS = [
    { id: "everything", label: "¡Everything!" },
    { id: "salmoncito", label: "¡Salmoncito!" },
    { id: "jalapeno", label: "¡Jalapeño & Cheddar!" },
    { id: "ajonjoli", label: "¡Ajonjolí!" },
    { id: "fresa", label: "¡Fresa Dulce!" },
    { id: "amapola", label: "¡Amapola!" }
  ];

  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawBaseBagel(c, palette, rng) {
    const outerR = 92;
    const innerR = 31;

    c.save();
    c.beginPath();
    c.arc(HALF, HALF + 5, outerR, 0, Math.PI * 2);
    c.arc(HALF, HALF + 5, innerR, 0, Math.PI * 2, true);
    c.fillStyle = "rgba(20, 10, 4, 0.24)";
    c.filter = "blur(6px)";
    c.fill();
    c.restore();

    c.save();
    c.beginPath();
    c.arc(HALF, HALF, outerR, 0, Math.PI * 2);
    c.arc(HALF, HALF, innerR, 0, Math.PI * 2, true);
    c.clip();

    const grad = c.createRadialGradient(HALF - 16, HALF - 18, innerR * 0.65, HALF, HALF, outerR + 4);
    grad.addColorStop(0.0, palette.innerShadow);
    grad.addColorStop(0.28, palette.midLight);
    grad.addColorStop(0.56, palette.highlight);
    grad.addColorStop(0.84, palette.midDark);
    grad.addColorStop(1.0, palette.edgeDark);
    c.fillStyle = grad;
    c.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

    for (let i = 0; i < 42; i++) {
      const angle = rng() * Math.PI * 2;
      const dist = innerR + 10 + rng() * (outerR - innerR - 18);
      const x = HALF + Math.cos(angle) * dist;
      const y = HALF + Math.sin(angle) * dist;
      const r = 2 + rng() * 5.5;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = rng() > 0.45 ? "rgba(255, 224, 175, 0.16)" : "rgba(110, 42, 10, 0.14)";
      c.fill();
    }

    c.save();
    c.beginPath();
    c.arc(HALF, HALF, (outerR + innerR) / 2, -Math.PI * 0.88, -Math.PI * 0.18);
    c.lineWidth = 18;
    c.lineCap = "round";
    c.strokeStyle = "rgba(255, 248, 232, 0.28)";
    c.filter = "blur(5px)";
    c.stroke();
    c.restore();

    const holeGrad = c.createRadialGradient(HALF, HALF, innerR - 2, HALF, HALF, innerR + 14);
    holeGrad.addColorStop(0, "rgba(55, 20, 4, 0.55)");
    holeGrad.addColorStop(1, "rgba(55, 20, 4, 0)");
    c.fillStyle = holeGrad;
    c.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

    c.restore();

    c.beginPath();
    c.arc(HALF, HALF, outerR, 0, Math.PI * 2);
    c.strokeStyle = "rgba(62, 24, 6, 0.45)";
    c.lineWidth = 2;
    c.stroke();
  }

  function drawSesameSeed(c, x, y, rot, fill) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, 4.1, 2.0, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = "rgba(70, 35, 10, 0.28)";
    c.lineWidth = 0.6;
    c.stroke();
    c.restore();
  }

  function createSprite(flavorId) {
    const off = document.createElement("canvas");
    off.width = SPRITE_SIZE;
    off.height = SPRITE_SIZE;
    const c = off.getContext("2d");
    const rng = makeRng(flavorId.split("").reduce((a, ch) => a * 31 + ch.charCodeAt(0), 17));

    const outerR = 92;
    const innerR = 31;

    if (flavorId === "everything") {
      drawBaseBagel(c, {
        innerShadow: "#8d4316",
        midLight: "#d67c32",
        highlight: "#f2a957",
        midDark: "#b85a1c",
        edgeDark: "#6e2c0b"
      }, rng);

      for (let i = 0; i < 115; i++) {
        const angle = rng() * Math.PI * 2;
        const dist = innerR + 7 + rng() * (outerR - innerR - 13);
        const x = HALF + Math.cos(angle) * dist;
        const y = HALF + Math.sin(angle) * dist;
        const roll = rng();
        if (roll < 0.34) {
          drawSesameSeed(c, x, y, rng() * Math.PI, "#fff4dc");
        } else if (roll < 0.56) {
          drawSesameSeed(c, x, y, rng() * Math.PI, "#201a17");
        } else if (roll < 0.78) {
          c.beginPath();
          c.arc(x, y, 1.7, 0, Math.PI * 2);
          c.fillStyle = "#1b1d26";
          c.fill();
        } else if (roll < 0.92) {
          c.save();
          c.translate(x, y);
          c.rotate(rng() * Math.PI);
          c.fillStyle = rng() > 0.5 ? "#e6b97a" : "#f5dec0";
          c.fillRect(-3.2, -1.8, 6.4, 3.6);
          c.restore();
        } else {
          c.fillStyle = "rgba(255, 255, 255, 0.92)";
          c.fillRect(x - 1.8, y - 1.8, 3.4, 3.4);
        }
      }
    } else if (flavorId === "ajonjoli") {
      drawBaseBagel(c, {
        innerShadow: "#9e531b",
        midLight: "#e3913c",
        highlight: "#f9c06e",
        midDark: "#c76d22",
        edgeDark: "#7d380e"
      }, rng);

      for (let i = 0; i < 120; i++) {
        const angle = rng() * Math.PI * 2;
        const dist = innerR + 6 + rng() * (outerR - innerR - 12);
        const x = HALF + Math.cos(angle) * dist;
        const y = HALF + Math.sin(angle) * dist;
        drawSesameSeed(c, x, y, angle + (rng() - 0.5) * 1.4, rng() > 0.25 ? "#fff3d6" : "#f2d39b");
      }
    } else if (flavorId === "jalapeno") {
      drawBaseBagel(c, {
        innerShadow: "#8d4314",
        midLight: "#db812e",
        highlight: "#f4b052",
        midDark: "#ba5e19",
        edgeDark: "#6e2e0a"
      }, rng);

      for (let i = 0; i < 16; i++) {
        const angle = rng() * Math.PI * 2;
        const dist = innerR + 14 + rng() * (outerR - innerR - 26);
        const x = HALF + Math.cos(angle) * dist;
        const y = HALF + Math.sin(angle) * dist;
        c.save();
        c.translate(x, y);
        c.rotate(rng() * Math.PI);
        c.beginPath();
        c.ellipse(0, 0, 11 + rng() * 8, 7 + rng() * 5, 0, 0, Math.PI * 2);
        c.fillStyle = rng() > 0.35 ? "rgba(255, 168, 28, 0.84)" : "rgba(214, 96, 12, 0.72)";
        c.fill();
        c.restore();
      }

      for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2 + 0.22;
        const dist = (outerR + innerR) / 2 + (i % 2 === 0 ? 4 : -4);
        const x = HALF + Math.cos(angle) * dist;
        const y = HALF + Math.sin(angle) * dist;
        c.save();
        c.translate(x, y);
        c.rotate(angle + 0.5);
        c.beginPath();
        c.ellipse(0, 0, 14, 11.5, 0, 0, Math.PI * 2);
        c.fillStyle = "#1f6e2f";
        c.fill();
        c.beginPath();
        c.ellipse(0, 0, 11, 8.8, 0, 0, Math.PI * 2);
        c.fillStyle = "#5cb85c";
        c.fill();
        c.beginPath();
        c.ellipse(0, 0, 6.2, 4.8, 0, 0, Math.PI * 2);
        c.fillStyle = "#e6f2b5";
        c.fill();
        for (let s = 0; s < 4; s++) {
          const sa = (s / 4) * Math.PI * 2;
          c.beginPath();
          c.arc(Math.cos(sa) * 3.1, Math.sin(sa) * 2.4, 1.3, 0, Math.PI * 2);
          c.fillStyle = "#f7df8b";
          c.fill();
        }
        c.restore();
      }
    } else if (flavorId === "salmoncito") {
      drawBaseBagel(c, {
        innerShadow: "#8c4215",
        midLight: "#d88135",
        highlight: "#f2ac5c",
        midDark: "#b55a1c",
        edgeDark: "#6d2d0c"
      }, rng);

      c.save();
      c.beginPath();
      c.arc(HALF, HALF, outerR - 6, 0, Math.PI * 2);
      c.arc(HALF, HALF, innerR + 3, 0, Math.PI * 2, true);
      c.fillStyle = "#fff9ef";
      c.fill();

      for (let i = 0; i < 36; i++) {
        const a = rng() * Math.PI * 2;
        const d = innerR + 8 + rng() * (outerR - innerR - 18);
        c.save();
        c.translate(HALF + Math.cos(a) * d, HALF + Math.sin(a) * d);
        c.rotate(rng() * Math.PI);
        c.fillStyle = "#3f8f3d";
        c.fillRect(-3.2, -1.1, 6.4, 2.2);
        c.restore();
      }

      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.15;
        const d = (outerR + innerR) / 2;
        const x = HALF + Math.cos(a) * d;
        const y = HALF + Math.sin(a) * d;
        c.save();
        c.translate(x, y);
        c.rotate(a + Math.PI / 2);
        const sGrad = c.createLinearGradient(-22, -10, 22, 10);
        sGrad.addColorStop(0, "#f26b44");
        sGrad.addColorStop(0.5, "#ff8b64");
        sGrad.addColorStop(1, "#df5531");
        c.beginPath();
        c.ellipse(0, 0, 25, 14, 0, 0, Math.PI * 2);
        c.fillStyle = sGrad;
        c.fill();
        c.strokeStyle = "rgba(255, 232, 220, 0.55)";
        c.lineWidth = 1.6;
        for (let m = -12; m <= 12; m += 8) {
          c.beginPath();
          c.moveTo(m, -10);
          c.quadraticCurveTo(m + 4, 0, m - 2, 10);
          c.stroke();
        }
        c.restore();
      }

      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.6;
        const d = (outerR + innerR) / 2 + 2;
        c.beginPath();
        c.arc(HALF + Math.cos(a) * d, HALF + Math.sin(a) * d, 13, a, a + 1.5);
        c.strokeStyle = "#8a275a";
        c.lineWidth = 2.6;
        c.stroke();
      }
      for (let i = 0; i < 10; i++) {
        const a = rng() * Math.PI * 2;
        const d = innerR + 12 + rng() * (outerR - innerR - 24);
        c.beginPath();
        c.arc(HALF + Math.cos(a) * d, HALF + Math.sin(a) * d, 3.1, 0, Math.PI * 2);
        c.fillStyle = "#3c5422";
        c.fill();
      }
      c.restore();
    } else if (flavorId === "fresa") {
      drawBaseBagel(c, {
        innerShadow: "#9d5620",
        midLight: "#e3984c",
        highlight: "#f7c27c",
        midDark: "#c7742c",
        edgeDark: "#7d3d12"
      }, rng);

      c.save();
      c.beginPath();
      c.arc(HALF, HALF, outerR - 8, 0, Math.PI * 2);
      c.arc(HALF, HALF, innerR + 4, 0, Math.PI * 2, true);
      const pinkGrad = c.createRadialGradient(HALF - 18, HALF - 18, innerR, HALF, HALF, outerR - 6);
      pinkGrad.addColorStop(0, "#ffd8e6");
      pinkGrad.addColorStop(0.55, "#f79bb9");
      pinkGrad.addColorStop(1, "#e26a92");
      c.fillStyle = pinkGrad;
      c.fill();

      c.beginPath();
      c.arc(HALF, HALF, (outerR + innerR) / 2, -Math.PI * 0.82, -Math.PI * 0.22);
      c.lineWidth = 12;
      c.lineCap = "round";
      c.strokeStyle = "rgba(255, 255, 255, 0.42)";
      c.filter = "blur(3px)";
      c.stroke();
      c.filter = "none";

      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.35;
        const d = (outerR + innerR) / 2;
        const x = HALF + Math.cos(a) * d;
        const y = HALF + Math.sin(a) * d;
        c.save();
        c.translate(x, y);
        c.rotate(a + 0.6);
        c.beginPath();
        c.moveTo(0, -13);
        c.bezierCurveTo(13, -10, 11, 10, 0, 14);
        c.bezierCurveTo(-11, 10, -13, -10, 0, -13);
        c.fillStyle = "#d92646";
        c.fill();
        c.beginPath();
        c.ellipse(0, 1, 5.5, 7, 0, 0, Math.PI * 2);
        c.fillStyle = "#ff8fa3";
        c.fill();
        c.fillStyle = "#ffe599";
        c.fillRect(-6, -4, 1.8, 1.8);
        c.fillRect(5, -3, 1.8, 1.8);
        c.fillRect(-4, 5, 1.8, 1.8);
        c.fillRect(4, 5, 1.8, 1.8);
        c.restore();
      }
      c.restore();
    } else {
      drawBaseBagel(c, {
        innerShadow: "#7d3610",
        midLight: "#cf7429",
        highlight: "#f3ad58",
        midDark: "#ad5116",
        edgeDark: "#632508"
      }, rng);

      for (let i = 0; i < 165; i++) {
        const angle = rng() * Math.PI * 2;
        const dist = innerR + 6 + rng() * (outerR - innerR - 11);
        const x = HALF + Math.cos(angle) * dist;
        const y = HALF + Math.sin(angle) * dist;
        c.beginPath();
        c.arc(x, y, 1.55 + rng() * 0.6, 0, Math.PI * 2);
        c.fillStyle = rng() > 0.3 ? "#1b1d28" : "#34374a";
        c.fill();
      }
    }

    return off;
  }

  const sprites = {};
  for (const f of FLAVORS) {
    sprites[f.id] = createSprite(f.id);
  }

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const bagels = [];
  const isMobile = () => width < 640;

  function spawnBagel(opts = {}) {
    const flavor = opts.flavorId
      ? FLAVORS.find(f => f.id === opts.flavorId) || FLAVORS[0]
      : FLAVORS[Math.floor(Math.random() * FLAVORS.length)];

    const depth = opts.depth !== undefined ? opts.depth : (Math.random() < 0.32 ? 0 : Math.random() < 0.72 ? 1 : 2);
    const baseSize = isMobile()
      ? [44, 58, 72][depth]
      : [56, 76, 98][depth];
    const size = baseSize * (0.9 + Math.random() * 0.22);

    let x;
    if (opts.x !== undefined) {
      x = opts.x;
    } else if (!isMobile() && Math.random() < 0.58) {
      x = width * (0.48 + Math.random() * 0.48);
    } else {
      x = 30 + Math.random() * (width - 60);
    }

    const y = opts.y !== undefined ? opts.y : -size - Math.random() * 140;
    const vy = (opts.burst ? 1.5 : 1) * ([0.65, 1.05, 1.48][depth] * (0.85 + Math.random() * 0.35));

    return {
      flavor,
      depth,
      size,
      x,
      y,
      vx: opts.vx || (Math.random() - 0.5) * 0.35,
      vy,
      swayAmp: 0.35 + Math.random() * 0.65,
      swaySpeed: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.022,
      alpha: [0.78, 0.92, 0.98][depth],
      extra: Boolean(opts.extra)
    };
  }

  function seedInitial() {
    bagels.length = 0;
    const count = isMobile() ? 13 : 22;
    for (let i = 0; i < count; i++) {
      const flavorId = FLAVORS[i % FLAVORS.length].id;
      const b = spawnBagel({
        flavorId,
        y: Math.random() * (height * 0.94)
      });
      bagels.push(b);
    }
    bagels.sort((a, b) => a.depth - b.depth);
  }
  seedInitial();

  let rainEnabled = true;

  function dropBurst(count = 15, forcedFlavorId = null) {
    if (!rainEnabled) {
      rainEnabled = true;
      if (toggleInput) toggleInput.checked = true;
      canvas.classList.remove("rain-off");
    }
    for (let i = 0; i < count; i++) {
      const fid = forcedFlavorId || FLAVORS[i % FLAVORS.length].id;
      bagels.push(spawnBagel({
        flavorId: fid,
        x: 40 + Math.random() * (width - 80),
        y: -40 - Math.random() * 260,
        vx: (Math.random() - 0.5) * 1.4,
        burst: true,
        extra: true
      }));
    }
    while (bagels.length > 52) {
      const idx = bagels.findIndex(b => b.extra);
      bagels.splice(idx >= 0 ? idx : 0, 1);
    }
    bagels.sort((a, b) => a.depth - b.depth);
  }

  function showPopToast(x, y, text) {
    if (!popLayer) return;
    const el = document.createElement("div");
    el.className = "bagel-pop-toast";
    el.textContent = text;
    el.style.left = x + "px";
    el.style.top = y + "px";
    popLayer.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }

  document.addEventListener("pointerdown", (e) => {
    if (!rainEnabled) return;
    if (e.target.closest("a, button, label, input")) return;
    const px = e.clientX;
    const py = e.clientY;
    for (let i = bagels.length - 1; i >= 0; i--) {
      const b = bagels[i];
      const dx = px - b.x;
      const dy = py - b.y;
      if (dx * dx + dy * dy <= (b.size * 0.52) ** 2) {
        b.vy = -5.2 - Math.random() * 2.2;
        b.vx = (Math.random() - 0.5) * 4.5;
        b.vRot = (Math.random() > 0.5 ? 1 : -1) * 0.16;
        showPopToast(px, py, b.flavor.label);
        break;
      }
    }
  });

  if (dropBtn) {
    dropBtn.addEventListener("click", () => {
      dropBurst(15);
      showPopToast(
        Math.min(width - 90, 140),
        height - 95,
        "¡15 bagels recién salidos!"
      );
    });
  }

  legendChips.forEach(chip => {
    chip.addEventListener("click", () => {
      const fid = chip.getAttribute("data-flavor");
      dropBurst(6, fid);
      const fl = FLAVORS.find(f => f.id === fid);
      if (fl) {
        const rect = chip.getBoundingClientRect();
        showPopToast(rect.left + rect.width / 2, rect.top, fl.label);
      }
    });
  });

  if (toggleInput) {
    toggleInput.addEventListener("change", () => {
      rainEnabled = toggleInput.checked;
      canvas.classList.toggle("rain-off", !rainEnabled);
    });
  }

  function getScrollOpacity() {
    const heroEl = document.querySelector(".hero");
    if (!heroEl) return 1;
    const heroH = heroEl.offsetHeight || window.innerHeight;
    const sy = window.scrollY || 0;
    if (sy < heroH * 0.65) return 1;
    const t = Math.min(1, (sy - heroH * 0.65) / (heroH * 0.55));
    return 1 - t * 0.72;
  }

  let tick = 0;
  function animate() {
    tick++;
    ctx.clearRect(0, 0, width, height);

    if (rainEnabled) {
      const scrollAlpha = getScrollOpacity();
      for (let i = bagels.length - 1; i >= 0; i--) {
        const b = bagels[i];
        const targetVy = [0.65, 1.05, 1.48][b.depth];
        if (b.vy < targetVy) {
          b.vy += 0.14;
        }
        b.vx *= 0.992;
        b.x += b.vx + Math.sin(tick * b.swaySpeed + b.phase) * b.swayAmp;
        b.y += b.vy;
        b.rot += b.vRot;
        if (Math.abs(b.vRot) > 0.028) b.vRot *= 0.975;

        if (b.y > height + b.size) {
          if (b.extra) {
            bagels.splice(i, 1);
            continue;
          }
          const fresh = spawnBagel({ depth: b.depth });
          bagels[i] = fresh;
          continue;
        }
        if (b.x < -b.size) b.x = width + b.size * 0.6;
        if (b.x > width + b.size) b.x = -b.size * 0.6;

        ctx.save();
        ctx.globalAlpha = b.alpha * scrollAlpha;
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        const sprite = sprites[b.flavor.id];
        ctx.drawImage(sprite, -b.size / 2, -b.size / 2, b.size, b.size);
        ctx.restore();
      }
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
