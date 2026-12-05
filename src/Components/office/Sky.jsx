"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber props */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MOON_POS, env } from "./timeOfDay";
import { cloudTexture, glowTexture, moonTexture, windowsTexture } from "./textures";

// Everything outside the glass: sky, sun, moon, stars, clouds and the city far below.

const skyShader = {
  uniforms: {
    uTop: { value: new THREE.Color() },
    uMid: { value: new THREE.Color() },
    uBot: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color() },
    uSunGlow: { value: 0 },
    uSunSize: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec3 vDir;
    void main() {
      vDir = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uTop, uMid, uBot, uSunColor, uSunDir;
    uniform float uSunGlow, uSunSize;
    varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir);
      float h = d.y;
      vec3 c = h > 0.0
        ? mix(uMid, uTop, pow(smoothstep(0.0, 0.65, h), 0.7))
        : mix(uMid, uBot, smoothstep(0.0, -0.18, h));
      float sd = max(dot(d, uSunDir), 0.0);
      float disc = smoothstep(0.9993 - uSunSize * 0.0012, 0.9997 - uSunSize * 0.0010, sd);
      c += uSunColor * (disc * 2.5 + pow(sd, 48.0) * 0.55 + pow(sd, 5.0) * 0.2) * uSunGlow;
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }
  `,
};

function Dome() {
  const mat = useRef();
  useFrame(() => {
    const u = mat.current.uniforms;
    u.uTop.value.copy(env.sky[0]);
    u.uMid.value.copy(env.sky[1]);
    u.uBot.value.copy(env.sky[2]);
    u.uSunDir.value.copy(env.sunDir);
    u.uSunColor.value.copy(env.sunColor);
    u.uSunGlow.value = env.sunGlow;
    u.uSunSize.value = env.sunSize;
  });
  return (
    <mesh renderOrder={-10}>
      <sphereGeometry args={[480, 48, 24]} />
      <shaderMaterial ref={mat} args={[skyShader]} side={THREE.BackSide} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Moon() {
  const disc = useRef();
  const halo = useRef();
  const tex = moonTexture();
  const glow = glowTexture();
  useFrame(() => {
    disc.current.material.opacity = 0.18 + env.moon * 0.82;
    halo.current.material.opacity = env.moon * 0.5;
  });
  return (
    <group position={MOON_POS}>
      <sprite ref={halo} scale={120} renderOrder={-9}>
        <spriteMaterial map={glow} color="#cfd9ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} fog={false} toneMapped={false} />
      </sprite>
      <mesh ref={disc} renderOrder={-8}>
        <circleGeometry args={[13, 48]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} fog={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Stars({ count = 1400 }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random() * Math.PI * 2;
      const y = 0.03 + Math.random() * 0.97;
      const r = Math.sqrt(1 - y * y);
      p.set([Math.cos(u) * r * 440, y * 440, Math.sin(u) * r * 440], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count]);
  useFrame(({ clock }) => {
    ref.current.material.opacity = env.stars * (0.85 + Math.sin(clock.elapsedTime * 1.7) * 0.15);
    ref.current.visible = env.stars > 0.01;
  });
  return (
    <points ref={ref} geometry={geo} renderOrder={-9}>
      <pointsMaterial size={1.7} sizeAttenuation={false} color="#ffffff" transparent depthWrite={false} fog={false} />
    </points>
  );
}

function Clouds() {
  const group = useRef();
  const tex = cloudTexture();
  const clouds = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const a = -Math.PI * 0.95 + (i / 14) * Math.PI * 1.4 + Math.random() * 0.2;
        const d = 260 + Math.random() * 120;
        return { a, d, y: 30 + Math.random() * 60, s: 60 + Math.random() * 70, speed: 0.004 + Math.random() * 0.006 };
      }),
    [],
  );
  useFrame((_, dt) => {
    group.current.children.forEach((sprite, i) => {
      const c = clouds[i];
      c.a += c.speed * dt * 0.5;
      sprite.position.set(Math.sin(c.a) * c.d, c.y, -Math.cos(c.a) * c.d);
      sprite.material.opacity = (1 - env.stars) * 0.75;
      sprite.material.color.copy(env.sky[1]).lerp(env.sunColor, 0.25).offsetHSL(0, -0.1, 0.12);
    });
  });
  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <sprite key={i} scale={[c.s, c.s / 2, 1]} renderOrder={-8}>
          <spriteMaterial map={tex} transparent depthWrite={false} fog={false} />
        </sprite>
      ))}
    </group>
  );
}

// The office is high up: the skyline drops away below the windows.
const GROUND = -180;

function City({ count = 320 }) {
  const mesh = useRef();
  const beacons = useRef();
  const { geo, matrices, tall } = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1);
    g.translate(0, 0.5, 0);
    const m = new THREE.Matrix4();
    const out = [];
    const tops = [];
    for (let i = 0; i < count; i++) {
      // mostly north and east, where the glass is
      const a = -Math.PI * 1.05 + Math.random() * Math.PI * 1.55;
      const d = 95 + Math.pow(Math.random(), 0.7) * 300;
      const x = Math.sin(a) * d;
      const z = -Math.cos(a) * d;
      const w = 8 + Math.random() * 18;
      // most roofs sit well below the office floor; a few towers come up to eye level far out
      const far = (d - 95) / 300;
      const h = 60 + Math.random() * 90 + (Math.random() < 0.1 ? 40 + far * 50 : 0);
      m.makeScale(w, h, w * (0.7 + Math.random() * 0.6));
      m.setPosition(x, GROUND, z);
      out.push(m.clone());
      if (h > 170) tops.push([x, GROUND + h + 1.5, z]);
    }
    return { geo: g, matrices: out, tall: tops };
  }, [count]);
  const base = useMemo(() => new THREE.Color("#3b4352"), []);

  const setRef = (inst) => {
    if (!inst || inst.userData.done) return;
    matrices.forEach((m, i) => inst.setMatrixAt(i, m));
    inst.instanceMatrix.needsUpdate = true;
    inst.userData.done = true;
    mesh.current = inst;
  };

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const mat = mesh.current.material;
    mat.emissiveIntensity = 0.05 + env.city * 1.6;
    mat.color.copy(env.fog).lerp(base, 0.55 + env.city * 0.3);
    if (beacons.current) {
      const on = Math.sin(clock.elapsedTime * 3) > 0.4;
      beacons.current.visible = env.city > 0.3 && on;
    }
  });

  return (
    <group>
      <instancedMesh ref={setRef} args={[geo, undefined, count]}>
        <meshStandardMaterial emissive="#ffffff" emissiveMap={windowsTexture()} roughness={0.85} metalness={0.1} />
      </instancedMesh>
      <group ref={beacons}>
        {tall.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.9, 8, 6]} />
            <meshBasicMaterial color="#ff3b30" toneMapped={false} fog={false} />
          </mesh>
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND, 0]}>
        <planeGeometry args={[1400, 1400]} />
        <meshStandardMaterial color="#20242c" roughness={1} />
      </mesh>
    </group>
  );
}

export default function Sky() {
  return (
    <>
      <Dome />
      <Stars />
      <Clouds />
      <Moon />
      <City />
    </>
  );
}
