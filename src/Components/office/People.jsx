"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber props */

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { canStand, people, screens, zoneAt } from "./layout";
import { input, player } from "./input";
import { ACCENT } from "./Building";

const Block = ({ size, color, radius = 0.04, ...rest }) => (
  <RoundedBox args={size} radius={Math.min(radius, Math.min(...size) / 2 - 0.001)} smoothness={2} {...rest}>
    <meshStandardMaterial color={color} roughness={0.75} />
  </RoundedBox>
);

function Hair({ style, color }) {
  switch (style) {
    case "afro":
      return (
        <mesh position={[0, 0.16, -0.02]} scale={[0.25, 0.2, 0.25]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color={color} roughness={1} />
        </mesh>
      );
    case "wrap":
      return <Block size={[0.34, 0.26, 0.34]} color={color} radius={0.12} position={[0, 0.24, -0.02]} rotation={[-0.2, 0, 0]} />;
    case "cap":
      return (
        <group position={[0, 0.17, 0]}>
          <Block size={[0.33, 0.1, 0.33]} color={color} />
          <Block size={[0.3, 0.03, 0.16]} color={color} position={[0, -0.03, 0.2]} />
        </group>
      );
    case "bun":
      return (
        <group>
          <Block size={[0.32, 0.08, 0.32]} color={color} position={[0, 0.17, -0.01]} />
          <mesh position={[0, 0.26, -0.12]}>
            <sphereGeometry args={[0.08, 12, 10]} />
            <meshStandardMaterial color={color} roughness={1} />
          </mesh>
        </group>
      );
    default:
      return <Block size={[0.31, 0.05, 0.31]} color={color} position={[0, 0.16, -0.01]} />;
  }
}

/* ---------------------------------- colleagues ---------------------------------- */

function Seated({ x, z, rot, y, pose, look }) {
  const torso = useRef();
  const head = useRef();
  const arms = useRef([]);
  const seed = useMemo(() => Math.random() * 10, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed;
    const h = head.current;
    const breathe = 1 + Math.sin(t * 1.6) * 0.012;
    torso.current.scale.y = breathe;
    let arm = -0.5;
    if (pose === "watch") {
      h.rotation.y = Math.sin(t * 0.25) * 0.18;
      h.rotation.x = 0.05;
      torso.current.rotation.x = -0.12;
      arm = -0.55;
    } else if (pose === "type") {
      h.rotation.x = 0.18 + Math.sin(t * 0.7) * 0.04;
      h.rotation.y = Math.sin(t * 0.21) * 0.08;
      arm = -1.2;
    } else if (pose === "read") {
      h.rotation.x = 0.38 + Math.sin(t * 0.5) * 0.03;
      arm = -1.05;
    } else if (pose === "vibe") {
      h.rotation.x = Math.pow(Math.abs(Math.sin(t * Math.PI * 0.95)), 2) * 0.22 - 0.05;
      torso.current.rotation.z = Math.sin(t * Math.PI * 0.95) * 0.05;
      arm = -0.65;
    }
    arms.current.forEach((a, i) => {
      if (!a) return;
      const tap = pose === "type" ? Math.sin(t * 13 + i * 2) * 0.07 : 0;
      a.rotation.x = arm + tap;
      a.rotation.z = (i ? -1 : 1) * (pose === "read" || pose === "type" ? -0.18 : 0.05);
    });
  });

  return (
    <group position={[x, 0, z]} rotation={[0, rot, 0]}>
      {[-0.1, 0.1].map((lx) => (
        <group key={lx}>
          <Block size={[0.15, 0.14, 0.46]} color={look.legs} position={[lx, y + 0.07, 0.2]} />
          <Block size={[0.13, y, 0.14]} color={look.legs} position={[lx, y / 2, 0.42]} />
          <Block size={[0.14, 0.08, 0.25]} color="#f2f2f2" position={[lx, 0.04, 0.47]} />
        </group>
      ))}
      <group ref={torso} position={[0, y + 0.1, -0.05]}>
        <Block size={[0.44, 0.58, 0.24]} color={look.top} position={[0, 0.29, 0]} radius={0.06} />
        <group ref={head} position={[0, 0.62, 0]}>
          <Block size={[0.3, 0.33, 0.3]} color={look.skin} position={[0, 0.17, 0]} radius={0.08} />
          <group position={[0, 0.17, 0]}>
            <Hair style={look.style} color={look.hair} />
            {pose === "vibe" && (
              <group>
                <mesh position={[0, 0.12, 0]} rotation={[0, 0, 0]}>
                  <torusGeometry args={[0.19, 0.02, 6, 20, Math.PI]} />
                  <meshStandardMaterial color="#111" />
                </mesh>
                {[-1, 1].map((s) => (
                  <Block key={s} size={[0.06, 0.12, 0.12]} color="#111" position={[s * 0.17, 0, 0]} />
                ))}
              </group>
            )}
          </group>
        </group>
        {[-1, 1].map((s, i) => (
          <group key={s} ref={(a) => (arms.current[i] = a)} position={[s * 0.28, 0.52, 0]}>
            <Block size={[0.11, 0.5, 0.12]} color={look.top} position={[0, -0.23, 0]} />
            <Block size={[0.09, 0.09, 0.09]} color={look.skin} position={[0, -0.5, 0]} />
          </group>
        ))}
        {pose === "read" && (
          <group position={[0, 0.25, 0.36]} rotation={[-0.9, 0, 0]}>
            <Block size={[0.32, 0.22, 0.03]} color="#ef5a24" radius={0.01} />
            <Block size={[0.3, 0.2, 0.01]} color="#f7f3ea" radius={0.004} position={[0, 0, 0.02]} />
          </group>
        )}
      </group>
    </group>
  );
}

export function Colleagues() {
  return people.map((p, i) => <Seated key={i} {...p} />);
}

/* ---------------------------------- you (Victor) ---------------------------------- */

const SKIN = "#5e3b2a";
const LOC = "#15100d";

function Locs() {
  // short twisted locs sprouting from the top and back of the head
  const locs = useMemo(() => {
    const out = [];
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      const ring = i % 2 ? 0.13 : 0.07;
      const x = Math.cos(a) * ring;
      const z = Math.sin(a) * ring - 0.02;
      if (z > 0.08 && ring > 0.1) continue; // keep the forehead clear
      out.push({ p: [x, 0.2 + (ring < 0.1 ? 0.05 : 0), z], r: [z * 2.2, 0, -x * 2.2], l: 0.14 + (i % 3) * 0.03 });
    }
    return out;
  }, []);
  return (
    <group>
      <Block size={[0.36, 0.1, 0.36]} color={LOC} position={[0, 0.15, -0.01]} radius={0.04} />
      {locs.map((l, i) => (
        <mesh key={i} position={l.p} rotation={l.r}>
          <cylinderGeometry args={[0.028, 0.034, l.l, 6]} />
          <meshStandardMaterial color={LOC} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

export function Walker({ wallsRef, onZone, onNear }) {
  const root = useRef();
  const body = useRef();
  const legs = useRef([]);
  const arms = useRef([]);
  const ring = useRef();
  const { camera, size } = useThree();
  const state = useRef({ phase: 0, speed: 0, zone: undefined, near: undefined, gpPrev: [] });
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const tmp = useMemo(() => ({ target: new THREE.Vector3(), dir: new THREE.Vector3(), want: new THREE.Vector3() }), []);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const k = input.keys;
    const st = state.current;
    let mz = input.joy.y + input.pad.y;
    let mx = input.joy.x + input.pad.x;
    let padRun = false;

    // physical game controller (standard mapping)
    const gp = typeof navigator !== "undefined" && navigator.getGamepads ? [...navigator.getGamepads()].find(Boolean) : null;
    if (gp) {
      const dz = (v) => (Math.abs(v) < 0.15 ? 0 : v);
      const btn = (i) => !!gp.buttons[i]?.pressed;
      const tapped = (i) => btn(i) && !st.gpPrev[i];
      if (input.enabled) {
        mx += dz(gp.axes[0] ?? 0);
        mz -= dz(gp.axes[1] ?? 0);
        if (btn(12)) mz += 1;
        if (btn(13)) mz -= 1;
        if (btn(14)) mx -= 1;
        if (btn(15)) mx += 1;
        input.yaw -= dz(gp.axes[2] ?? 0) * 2.4 * dt;
        input.pitch = Math.min(0.95, Math.max(-0.2, input.pitch + dz(gp.axes[3] ?? 0) * 1.6 * dt));
        padRun = btn(7) || btn(10) || btn(5);
        if (tapped(0)) input.onView?.();
      } else if (tapped(1) || tapped(0)) {
        input.onClose?.();
      }
      st.gpPrev = gp.buttons.map((b) => b.pressed);
    }

    if (input.enabled) {
      input.yaw -= input.turn * 1.9 * dt;
      if (k.has("KeyW") || k.has("ArrowUp")) mz += 1;
      if (k.has("KeyS") || k.has("ArrowDown")) mz -= 1;
      if (k.has("KeyD") || k.has("ArrowRight")) mx += 1;
      if (k.has("KeyA") || k.has("ArrowLeft")) mx -= 1;
    } else {
      mz = mx = 0;
    }

    const sy = Math.sin(input.yaw);
    const cy = Math.cos(input.yaw);
    let dx = -sy * mz + cy * mx;
    let dz = -cy * mz - sy * mx;
    const len = Math.hypot(dx, dz);
    if (len > 1) {
      dx /= len;
      dz /= len;
    }
    const run = input.run || padRun || k.has("ShiftLeft") || k.has("ShiftRight") || Math.hypot(input.joy.x, input.joy.y) > 0.92;
    const speed = (run ? 8 : 4.2) * Math.min(len, 1);
    st.speed = THREE.MathUtils.lerp(st.speed, speed, 1 - Math.exp(-10 * dt));

    if (len > 0.01) {
      const n = Math.hypot(dx, dz);
      const nx = player.x + (dx / n) * speed * dt;
      const nz = player.z + (dz / n) * speed * dt;
      if (canStand(nx, player.z)) player.x = nx;
      if (canStand(player.x, nz)) player.z = nz;
      let diff = Math.atan2(dx, dz) - player.heading;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      player.heading += diff * (1 - Math.exp(-12 * dt));
    }
    player.yaw = input.yaw;

    // walk cycle
    const amount = Math.min(st.speed / 4, 1.4);
    st.phase += dt * (3 + st.speed * 1.6);
    const swing = Math.sin(st.phase) * 0.6 * amount;
    if (legs.current[0]) {
      legs.current[0].rotation.x = swing;
      legs.current[1].rotation.x = -swing;
      arms.current[0].rotation.x = -swing * 0.8;
      arms.current[1].rotation.x = swing * 0.8;
    }
    const idle = performance.now() / 1000;
    body.current.position.y = Math.abs(Math.cos(st.phase)) * 0.05 * amount + Math.sin(idle * 1.6) * 0.006;

    ring.current.material.opacity = 0.55 + Math.sin(idle * 3.2) * 0.3;
    ring.current.scale.setScalar(1 + Math.sin(idle * 3.2) * 0.06);

    root.current.position.set(player.x, 0, player.z);
    root.current.rotation.y = player.heading;

    // camera orbits behind and pulls in when something solid is in the way
    const portrait = size.width < size.height;
    const dist = portrait ? 8.4 : 6.2;
    const cp = Math.cos(input.pitch);
    tmp.target.set(player.x, portrait ? 2.6 : 2.2, player.z);
    tmp.dir.set(sy * cp, Math.sin(input.pitch), cy * cp).normalize();
    ray.set(tmp.target, tmp.dir);
    ray.far = dist;
    const hit = ray.intersectObjects(wallsRef.current, false)[0];
    const d = hit ? Math.max(hit.distance - 0.3, 0.4) : dist;
    tmp.want.copy(tmp.target).addScaledVector(tmp.dir, d);
    camera.position.lerp(tmp.want, hit ? 1 : 1 - Math.exp(-14 * dt));
    camera.lookAt(tmp.target);

    // where are we, and which screen are we watching?
    const zone = zoneAt(player.x, player.z)?.name ?? null;
    if (zone !== st.zone) {
      st.zone = zone;
      onZone(zone);
    }
    let best = null;
    let bestD = Infinity;
    for (const s of screens) {
      const ox = player.x - s.x;
      const oz = player.z - s.z;
      const dd = Math.hypot(ox, oz);
      const front = (ox * s.normal.x + oz * s.normal.z) / (dd || 1);
      if (dd < (s.featured ? 10.5 : 7) && front > 0.45 && dd < bestD) {
        best = s.id;
        bestD = dd;
      }
    }
    if (best !== st.near) {
      st.near = best;
      onNear(best);
    }
  });

  return (
    <group ref={root}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <circleGeometry args={[0.55, 32]} />
        <meshBasicMaterial color="#000" transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[0.62, 0.72, 48]} />
        <meshBasicMaterial color={ACCENT} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 2.8, 1.2]} intensity={5} distance={5} decay={1.6} color="#fff1d6" />

      <group ref={body}>
        {[-1, 1].map((s, i) => (
          <group key={s} ref={(g) => (legs.current[i] = g)} position={[s * 0.12, 0.88, 0]}>
            <Block size={[0.17, 0.78, 0.2]} color="#23262d" position={[0, -0.42, 0]} />
            <Block size={[0.18, 0.1, 0.3]} color="#f4f4f2" position={[0, -0.84, 0.04]} />
          </group>
        ))}
        {/* tee under an open cream overshirt */}
        <Block size={[0.48, 0.7, 0.26]} color="#121214" position={[0, 1.24, 0]} radius={0.06} />
        {[-1, 1].map((s) => (
          <Block key={s} size={[0.17, 0.72, 0.29]} color="#e6d6b8" position={[s * 0.17, 1.24, 0]} radius={0.05} />
        ))}
        <Block size={[0.12, 0.02, 0.05]} color={ACCENT} position={[0.12, 1.42, 0.145]} radius={0.005} />
        {[-1, 1].map((s, i) => (
          <group key={s} ref={(g) => (arms.current[i] = g)} position={[s * 0.33, 1.54, 0]}>
            <Block size={[0.13, 0.62, 0.15]} color="#e6d6b8" position={[0, -0.3, 0]} />
            <Block size={[0.1, 0.1, 0.1]} color={SKIN} position={[0, -0.66, 0]} />
          </group>
        ))}
        {/* head: locs, glasses, beard */}
        <group position={[0, 1.84, 0]}>
          <Block size={[0.36, 0.4, 0.36]} color={SKIN} radius={0.1} />
          <Block size={[0.3, 0.1, 0.06]} color="#1a120d" position={[0, -0.15, 0.16]} radius={0.03} />
          <group position={[0, 0.03, 0.185]}>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.08, 0, 0]}>
                <torusGeometry args={[0.055, 0.012, 6, 18]} />
                <meshStandardMaterial color="#0b0b0d" roughness={0.3} />
              </mesh>
            ))}
            <Block size={[0.05, 0.012, 0.012]} color="#0b0b0d" radius={0.004} />
          </group>
          <Locs />
        </group>
      </group>
    </group>
  );
}
