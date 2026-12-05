import * as THREE from "three";

// Small procedural textures, drawn once on a canvas. No image downloads for the environment.

const rng = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const make = (w, h, draw, { srgb = true, repeat } = {}) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  t.anisotropy = 4;
  return t;
};

const cache = {};
const once = (key, fn) => (cache[key] ??= fn());

// Soft white radial blob: glows, light pools, clouds.
export const glowTexture = () =>
  once("glow", () =>
    make(128, 128, (g) => {
      const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grd.addColorStop(0, "rgba(255,255,255,1)");
      grd.addColorStop(0.35, "rgba(255,255,255,0.35)");
      grd.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 128, 128);
    }),
  );

export const cloudTexture = () =>
  once("cloud", () =>
    make(256, 128, (g) => {
      const r = rng(11);
      for (let i = 0; i < 26; i++) {
        const x = 40 + r() * 176;
        const y = 50 + r() * 40 - Math.abs(x - 128) * 0.15;
        const s = 18 + r() * 30;
        const grd = g.createRadialGradient(x, y, 0, x, y, s);
        grd.addColorStop(0, "rgba(255,255,255,0.55)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 256, 128);
      }
    }),
  );

export const moonTexture = () =>
  once("moon", () =>
    make(256, 256, (g) => {
      const grd = g.createRadialGradient(110, 100, 10, 128, 128, 128);
      grd.addColorStop(0, "#fbf8ef");
      grd.addColorStop(1, "#d9d3c4");
      g.fillStyle = grd;
      g.fillRect(0, 0, 256, 256);
      const r = rng(3);
      // maria: big soft grey patches
      for (let i = 0; i < 9; i++) {
        const x = 40 + r() * 170;
        const y = 40 + r() * 170;
        const s = 18 + r() * 40;
        const m = g.createRadialGradient(x, y, 0, x, y, s);
        m.addColorStop(0, "rgba(150,145,138,0.45)");
        m.addColorStop(1, "rgba(150,145,138,0)");
        g.fillStyle = m;
        g.fillRect(0, 0, 256, 256);
      }
      // craters
      for (let i = 0; i < 40; i++) {
        const x = r() * 256;
        const y = r() * 256;
        const s = 1.5 + r() * 6;
        g.beginPath();
        g.arc(x, y, s, 0, Math.PI * 2);
        g.fillStyle = "rgba(120,115,108,0.35)";
        g.fill();
        g.beginPath();
        g.arc(x - s * 0.25, y - s * 0.25, s * 0.7, 0, Math.PI * 2);
        g.fillStyle = "rgba(255,255,250,0.25)";
        g.fill();
      }
    }),
  );

// Lit and dark windows for the skyline (used as an emissive map).
export const windowsTexture = () =>
  once("windows", () =>
    make(
      128,
      256,
      (g) => {
        g.fillStyle = "#000";
        g.fillRect(0, 0, 128, 256);
        const r = rng(21);
        for (let y = 4; y < 256; y += 8) {
          for (let x = 4; x < 128; x += 12) {
            if (r() > 0.42) continue;
            const warm = r() > 0.3;
            g.fillStyle = warm ? `hsl(${36 + r() * 12} 90% ${60 + r() * 25}%)` : `hsl(205 60% ${70 + r() * 20}%)`;
            g.fillRect(x, y, 7, 4);
          }
        }
      },
      { repeat: [3, 7] },
    ),
  );

// Dense leaves for the living wall.
export const leavesTexture = () =>
  once("leaves", () =>
    make(
      512,
      512,
      (g) => {
        g.fillStyle = "#1d3b25";
        g.fillRect(0, 0, 512, 512);
        const r = rng(5);
        const greens = ["#2f6b3c", "#3f8f58", "#5fb878", "#2a5a33", "#86c98f", "#4c7f3a"];
        for (let i = 0; i < 1400; i++) {
          const x = r() * 512;
          const y = r() * 512;
          const s = 6 + r() * 14;
          g.save();
          g.translate(x, y);
          g.rotate(r() * Math.PI * 2);
          g.fillStyle = greens[Math.floor(r() * greens.length)];
          g.beginPath();
          g.ellipse(0, 0, s, s * 0.45, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
      },
      { repeat: [3, 2] },
    ),
  );

// Fine terrazzo for the floor.
export const floorTexture = () =>
  once("floor", () =>
    make(
      512,
      512,
      (g) => {
        g.fillStyle = "#d9d4ca";
        g.fillRect(0, 0, 512, 512);
        const r = rng(9);
        const chips = ["#b9b1a3", "#eae6de", "#a8a092", "#c9b8a0", "#8f9a8b"];
        for (let i = 0; i < 2600; i++) {
          g.fillStyle = chips[Math.floor(r() * chips.length)];
          const s = 1 + r() * 3.5;
          g.fillRect(r() * 512, r() * 512, s, s * (0.6 + r() * 0.8));
        }
      },
      { repeat: [10, 7] },
    ),
  );
