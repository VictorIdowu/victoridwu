"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber props */

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { screens } from "./layout";
import { env } from "./timeOfDay";
import { glowTexture } from "./textures";
import { FONT, MONO } from "./Building";
import { hostOf, imgSrc } from "../../data/projects";

/* ---------------------------------- slides (drawn on canvas) ---------------------------------- */

const SW = 1280;
const SH = 720;
const PERIOD = 7; // seconds per slide
const FADE = 0.9;

function fonts() {
  const sans = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace";
  return { sans, mono };
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function wrap(g, text, maxW) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function chips(g, items, x, y, f, color) {
  g.font = `500 24px ${f.mono}`;
  let cx = x;
  for (const s of items) {
    const w = g.measureText(s).width + 36;
    if (cx + w > SW - 90) break;
    roundRect(g, cx, y, w, 46, 23);
    g.strokeStyle = "rgba(255,255,255,0.18)";
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = color;
    g.fillText(s, cx + 18, y + 31);
    cx += w + 12;
  }
}

function backdrop(g, color) {
  g.fillStyle = "#0c0c0f";
  g.fillRect(0, 0, SW, SH);
  const grd = g.createRadialGradient(SW * 0.85, SH * 0.2, 0, SW * 0.85, SH * 0.2, SW * 0.7);
  grd.addColorStop(0, `${color}88`);
  grd.addColorStop(1, `${color}00`);
  g.fillStyle = grd;
  g.fillRect(0, 0, SW, SH);
}

function footer(g, f, n, total, p) {
  g.font = `400 20px ${f.mono}`;
  g.fillStyle = "#5a5a63";
  g.fillText("VICTOR IDOWU · SELECTED WORK", 90, SH - 50);
  g.textAlign = "right";
  g.fillText(`${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, SW - 90, SH - 50);
  g.textAlign = "left";
  if (p.url) {
    g.fillStyle = "#86e39a";
    g.fillText(`LIVE · ${hostOf(p.url).toUpperCase()} ↗`, 90, 88);
  }
}

function drawShot(g, p, image) {
  const grd = g.createLinearGradient(0, 0, SW, SH);
  grd.addColorStop(0, p.color);
  grd.addColorStop(1, "#0c0c0f");
  g.fillStyle = grd;
  g.fillRect(0, 0, SW, SH);
  const w = 1080;
  const bar = 44;
  const ih = (w * 9) / 16;
  const x = (SW - w) / 2;
  const y = (SH - ih - bar) / 2;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.5)";
  g.shadowBlur = 40;
  g.shadowOffsetY = 18;
  roundRect(g, x, y, w, ih + bar, 18);
  g.fillStyle = "#18181c";
  g.fill();
  g.restore();
  g.save();
  roundRect(g, x, y, w, ih + bar, 18);
  g.clip();
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    g.beginPath();
    g.arc(x + 26 + i * 22, y + bar / 2, 7, 0, Math.PI * 2);
    g.fillStyle = c;
    g.fill();
  });
  const f = fonts();
  roundRect(g, x + w / 2 - 200, y + 9, 400, 26, 8);
  g.fillStyle = "rgba(255,255,255,0.06)";
  g.fill();
  g.font = `400 17px ${f.mono}`;
  g.fillStyle = "#8b8b94";
  g.textAlign = "center";
  g.fillText(hostOf(p.url) ?? p.name, x + w / 2, y + 28);
  g.textAlign = "left";
  // cover-fit the screenshot from the top
  const iw = image.width;
  const ihh = image.height;
  const scale = Math.max(w / iw, ih / ihh);
  const sw = w / scale;
  const sh = ih / scale;
  g.drawImage(image, (iw - sw) / 2, 0, sw, sh, x, y + bar, w, ih);
  g.restore();
}

function drawTitle(g, p, n, total, index) {
  const f = fonts();
  backdrop(g, p.color);
  footer(g, f, n, total, p);
  g.font = `400 24px ${f.mono}`;
  g.fillStyle = "#8b8b94";
  g.fillText(`PROJECT ${String(index + 1).padStart(2, "0")}${p.role ? `  ·  ${p.role.toUpperCase()}` : ""}`, 90, 210);
  let size = 128;
  g.font = `600 ${size}px ${f.sans}`;
  while (g.measureText(p.name).width > SW - 180 && size > 60) {
    size -= 6;
    g.font = `600 ${size}px ${f.sans}`;
  }
  g.fillStyle = "#ededef";
  g.fillText(p.name, 86, 210 + size + 10);
  g.font = `500 46px ${f.sans}`;
  g.fillStyle = new THREE.Color(p.color).offsetHSL(0, 0, 0.18).getStyle();
  g.fillText(p.tagline, 90, 210 + size + 86);
  chips(g, p.stack, 90, 520, f, "#c9c9cf");
}

function drawAbout(g, p, n, total) {
  const f = fonts();
  backdrop(g, p.color);
  footer(g, f, n, total, p);
  g.fillStyle = p.color;
  g.fillRect(90, 150, 8, 300);
  g.font = `400 24px ${f.mono}`;
  g.fillStyle = "#8b8b94";
  g.fillText("WHAT IT DOES", 126, 172);
  g.font = `500 42px ${f.sans}`;
  g.fillStyle = "#ededef";
  wrap(g, p.description, SW - 240)
    .slice(0, 6)
    .forEach((line, i) => g.fillText(line, 126, 238 + i * 58));
  g.font = `400 24px ${f.mono}`;
  g.fillStyle = "#8b8b94";
  g.fillText("BUILT WITH", 90, 560);
  chips(g, p.stack, 90, 585, f, "#c9c9cf");
}

function useSlides(screen, shot) {
  const { project: p, id } = screen;
  const slides = useMemo(() => {
    const kinds = shot ? ["shot", "title", "about"] : ["title", "about"];
    return kinds.map((kind) => {
      const c = document.createElement("canvas");
      c.width = SW;
      c.height = SH;
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return { kind, canvas: c, tex };
    });
  }, [shot]);

  useEffect(() => {
    let live = true;
    const draw = () => {
      if (!live) return;
      slides.forEach((s, i) => {
        const g = s.canvas.getContext("2d");
        if (s.kind === "shot") drawShot(g, p, shot.image);
        if (s.kind === "title") drawTitle(g, p, i + 1, slides.length, id);
        if (s.kind === "about") drawAbout(g, p, i + 1, slides.length);
        s.tex.needsUpdate = true;
      });
    };
    draw();
    // redraw once the web fonts are in, so the canvas text matches the site
    document.fonts?.ready.then(draw);
    return () => {
      live = false;
    };
  }, [slides, p, shot, id]);

  useEffect(() => () => slides.forEach((s) => s.tex.dispose()), [slides]);
  return slides;
}

/* ---------------------------------- one screen ---------------------------------- */

function Screen({ screen, shot, onOpen }) {
  const { project: p, w, h, y, featured, id } = screen;
  const slides = useSlides(screen, shot);
  const planes = useRef([]);
  const bar = useRef();
  const halo = useRef();
  const pool = useRef();
  const glow = glowTexture();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + id * 2.3;
    const n = slides.length;
    const k = Math.floor(t / PERIOD) % n;
    const prev = (k - 1 + n) % n;
    const p = Math.min(1, (t % PERIOD) / FADE);
    planes.current.forEach((m, j) => {
      if (!m) return;
      let o = 1;
      if (j > 0) {
        o = 0;
        if (j === k) o = k > prev ? p : 1;
        else if (j === prev) o = k > prev ? 1 : 1 - p;
      }
      m.material.opacity = o;
      m.visible = o > 0.001;
    });
    bar.current.scale.x = Math.max(0.001, (t % PERIOD) / PERIOD);
    bar.current.position.x = (-w / 2) * (1 - bar.current.scale.x);
    const lit = 0.18 + env.lamps * 0.3;
    halo.current.material.opacity = lit + Math.sin(t * 1.3) * 0.03;
    pool.current.material.opacity = lit * 0.9;
  });

  const open = (e) => {
    if (e.delta > 6) return;
    e.stopPropagation();
    onOpen(id);
  };

  const postX = featured ? [-w * 0.32, w * 0.32] : [0];
  const bottom = y - h / 2;

  return (
    <group position={[screen.x, 0, screen.z]} rotation={[0, screen.rot, 0]}>
      {/* halo behind the screen and a pool of its light on the floor */}
      <mesh ref={halo} position={[0, y, -0.2]}>
        <planeGeometry args={[w + 4, h + 3]} />
        <meshBasicMaterial map={glow} color={p.color} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={pool} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 1.8]}>
        <planeGeometry args={[w * 1.3, 4.5]} />
        <meshBasicMaterial map={glow} color={p.color} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>

      {/* stand */}
      {postX.map((px) => (
        <group key={px} position={[px, 0, -0.12]}>
          <mesh position={[0, bottom / 2 + 0.2, 0]}>
            <boxGeometry args={[0.09, bottom + 0.4, 0.09]} />
            <meshStandardMaterial color="#1b1c20" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.5, 0.06, 0.9]} />
            <meshStandardMaterial color="#1b1c20" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* bezel */}
      <RoundedBox args={[w + 0.2, h + 0.2, 0.12]} radius={0.05} position={[0, y, -0.07]}>
        <meshStandardMaterial color="#121215" metalness={0.5} roughness={0.35} />
      </RoundedBox>

      {/* slides */}
      <group
        position={[0, y, 0]}
        onClick={open}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        {slides.map((s, j) => (
          <mesh key={s.kind} ref={(m) => (planes.current[j] = m)} position={[0, 0, 0.001 + j * 0.002]} renderOrder={5 + j}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={s.tex} transparent depthWrite={j === 0} toneMapped={false} />
          </mesh>
        ))}
        <mesh ref={bar} position={[0, -h / 2 + 0.02, 0.02]} renderOrder={12}>
          <planeGeometry args={[w, 0.035]} />
          <meshBasicMaterial color={p.color} toneMapped={false} />
        </mesh>
      </group>

      {/* nameplate under the screen */}
      <group position={[0, bottom - (featured ? 0.5 : 0.4), 0]}>
        <RoundedBox args={[featured ? 3.6 : 2.7, featured ? 0.66 : 0.52, 0.06]} radius={0.03} position={[0, 0, -0.04]}>
          <meshStandardMaterial color="#121215" roughness={0.5} />
        </RoundedBox>
        <Text font={FONT} fontSize={featured ? 0.26 : 0.2} color="#ededef" position={[0, featured ? 0.09 : 0.07, 0.001]} anchorX="center" anchorY="middle" maxWidth={featured ? 3.4 : 2.6}>
          {p.name}
        </Text>
        <Text font={MONO} fontSize={featured ? 0.1 : 0.08} color="#9a9aa3" position={[0, featured ? -0.16 : -0.13, 0.001]} anchorX="center" anchorY="middle" letterSpacing={0.12}>
          {p.tagline.toUpperCase()}
        </Text>
      </group>
    </group>
  );
}

/* ---------------------------------- all screens ---------------------------------- */

export default function Screens({ onOpen }) {
  const withShots = screens.filter((s) => s.project.img);
  const shots = useTexture(withShots.map((s) => imgSrc(s.project.img)));
  const byId = Object.fromEntries(withShots.map((s, i) => [s.id, shots[i]]));
  return screens.map((s) => <Screen key={s.id} screen={s} shot={byId[s.id]} onOpen={onOpen} />);
}
