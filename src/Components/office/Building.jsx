"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber props */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles, Text } from "@react-three/drei";
import * as THREE from "three";
import { HALL, WATERFALL } from "./layout";
import { env } from "./timeOfDay";
import { floorTexture, glowTexture, leavesTexture } from "./textures";

export const FONT = "/fonts/Geist-SemiBold.ttf";
export const FONT_MEDIUM = "/fonts/Geist-Medium.ttf";
export const MONO = "/fonts/GeistMono-Regular.ttf";
export const ACCENT = "#86e39a";

const { x0, x1, z0, z1, h: H } = HALL;
const W = x1 - x0;
const D = z1 - z0;

// Anything registered here stops the follow camera (so it never ends up outside the glass).
function Solid({ register, ...props }) {
  return <mesh ref={register} {...props} />;
}

/* ---------------------------------- shell ---------------------------------- */

function Glass({ register, from, to, axis }) {
  // A floor-to-ceiling curtain wall along x (axis "x") or z, with slim mullions.
  const len = Math.abs(to - from);
  const mid = (from + to) / 2;
  const n = Math.round(len / 4);
  const fixed = axis === "x" ? z0 : x1;
  const at = (v, y) => (axis === "x" ? [v, y, fixed] : [fixed, y, v]);
  return (
    <group>
      <Solid register={register} position={at(mid, H / 2)} rotation={[0, axis === "x" ? 0 : -Math.PI / 2, 0]} renderOrder={2}>
        <planeGeometry args={[len, H]} />
        <meshStandardMaterial color="#cfe3ef" transparent opacity={0.07} roughness={0.05} metalness={0.4} depthWrite={false} side={THREE.DoubleSide} />
      </Solid>
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = from + (i * len) / n;
        return (
          <mesh key={i} position={at(v, H / 2)}>
            <boxGeometry args={axis === "x" ? [0.1, H, 0.14] : [0.14, H, 0.1]} />
            <meshStandardMaterial color="#25272c" roughness={0.4} metalness={0.6} />
          </mesh>
        );
      })}
      {[0.06, 1.1, H - 0.06].map((y) => (
        <mesh key={y} position={at(mid, y)}>
          <boxGeometry args={axis === "x" ? [len, y === 1.1 ? 0.05 : 0.12, 0.14] : [0.14, y === 1.1 ? 0.05 : 0.12, len]} />
          <meshStandardMaterial color="#25272c" roughness={0.4} metalness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Floor() {
  const tex = floorTexture();
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0, (z0 + z1) / 2]}>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial map={tex} roughness={0.42} metalness={0.05} />
      </mesh>
      {/* a warm oak walkway from the entrance to the main stage */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 3]}>
        <planeGeometry args={[4.2, 34]} />
        <meshStandardMaterial color="#b98a5e" roughness={0.6} />
      </mesh>
      {[-2.1, 2.1].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.008, 3]}>
          <planeGeometry args={[0.08, 34]} />
          <meshBasicMaterial color={ACCENT} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Ceiling() {
  const strips = useRef();
  const base = useMemo(() => new THREE.Color("#fff2dc"), []);
  useFrame(() => {
    strips.current.children.forEach((m) => m.material.color.copy(base).multiplyScalar(0.45 + env.lamps * 0.75));
  });
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, H, (z0 + z1) / 2]}>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#2a2b30" roughness={0.9} />
      </mesh>
      <group ref={strips}>
        {[-16, -9, -2, 5, 12, 18].map((z) => (
          <mesh key={z} rotation={[Math.PI / 2, 0, 0]} position={[0, H - 0.02, z]}>
            <planeGeometry args={[W - 6, 0.22]} />
            <meshBasicMaterial toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Clusters of glowing globes hanging over the lounges.
export function Pendants({ spots }) {
  const globes = useRef([]);
  const base = useMemo(() => new THREE.Color("#ffd9a3"), []);
  useFrame(() => {
    globes.current.forEach((m) => m && m.material.color.copy(base).multiplyScalar(0.55 + env.lamps * 0.9));
  });
  let k = 0;
  return (
    <group>
      {spots.map(([x, z], i) =>
        [
          [-0.7, 5.6, 0.2],
          [0.6, 6.1, -0.3],
          [0, 5.2, 0.5],
        ].map(([dx, y, dz], j) => {
          const idx = k++;
          return (
            <group key={`${i}-${j}`} position={[x + dx, 0, z + dz]}>
              <mesh position={[0, (H + y) / 2, 0]}>
                <cylinderGeometry args={[0.01, 0.01, H - y, 4]} />
                <meshBasicMaterial color="#111" />
              </mesh>
              <mesh ref={(m) => (globes.current[idx] = m)} position={[0, y, 0]}>
                <sphereGeometry args={[0.32, 20, 14]} />
                <meshBasicMaterial toneMapped={false} />
              </mesh>
            </group>
          );
        }),
      )}
    </group>
  );
}

function SouthWall({ register }) {
  const stripes = ["#86e39a", "#ffd23a", "#ef5a24", "#3b7be8", "#c58bf2"];
  return (
    <group>
      <Solid register={register} position={[0, H / 2, z1 + 0.15]}>
        <boxGeometry args={[W + 0.6, H, 0.3]} />
        <meshStandardMaterial color="#ece6dc" roughness={0.9} />
      </Solid>
      {/* entrance doors */}
      <mesh position={[0, 1.7, z1 - 0.02]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[5, 3.4]} />
        <meshStandardMaterial color="#1c1f24" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.7, z1 - 0.03]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.06, 3.4]} />
        <meshBasicMaterial color="#9aa3ad" />
      </mesh>
      {/* the sign over the door, facing into the room */}
      <group position={[0, 5.4, z1 - 0.04]} rotation={[0, Math.PI, 0]}>
        <Text font={FONT} fontSize={1.05} color="#18181b" anchorX="center" anchorY="middle" letterSpacing={-0.03}>
          Victor Idowu
        </Text>
        <Text font={MONO} fontSize={0.26} color="#55555c" position={[0, -0.95, 0]} anchorX="center" letterSpacing={0.25}>
          STUDIO · LAGOS · BUILDS / WEARS / READS / LISTENS
        </Text>
        <mesh position={[0, -1.45, 0]}>
          <planeGeometry args={[1.6, 0.06]} />
          <meshBasicMaterial color={ACCENT} toneMapped={false} />
        </mesh>
      </group>
      {/* bold colour stripes on either side of the door */}
      {stripes.map((c, i) => (
        <group key={c}>
          <mesh position={[8 + i * 1.1, 4.5, z1 - 0.03]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.7, 6.4]} />
            <meshStandardMaterial color={c} roughness={0.8} />
          </mesh>
          <mesh position={[-8 - i * 1.1, 4.5, z1 - 0.03]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.7, 6.4]} />
            <meshStandardMaterial color={stripes[stripes.length - 1 - i]} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------------------------------- living wall + waterfall ---------------------------------- */

const waterShader = {
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color("#8fd0e8") } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
    float hash(float n) { return fract(sin(n) * 43758.5453); }
    void main() {
      float col = floor(vUv.x * 170.0);
      float speed = 0.7 + hash(col) * 0.9;
      float s = fract(vUv.y * (2.0 + hash(col + 7.0) * 2.0) + uTime * speed + hash(col + 3.0) * 10.0);
      float streak = smoothstep(0.0, 0.5, s) * smoothstep(1.0, 0.65, s);
      float a = 0.28 + 0.5 * streak;
      a *= smoothstep(0.0, 0.04, vUv.x) * smoothstep(1.0, 0.96, vUv.x);
      vec3 c = mix(uColor, vec3(1.0), streak * 0.55 + (1.0 - vUv.y) * 0.15);
      gl_FragColor = vec4(c, a);
      #include <colorspace_fragment>
    }
  `,
};

const poolShader = {
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color("#8fd0e8") } },
  vertexShader: waterShader.vertexShader,
  fragmentShader: /* glsl */ `
    uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
    void main() {
      // ripples spreading out from where the water lands (the uv.x = 0 edge)
      float d = vUv.x * 6.0;
      float r = sin(d * 9.0 - uTime * 4.0) * 0.5 + 0.5;
      float r2 = sin((vUv.y * 22.0 + vUv.x * 4.0) - uTime * 1.3) * 0.5 + 0.5;
      float foam = smoothstep(0.15, 0.0, vUv.x);
      vec3 c = mix(uColor * 0.55, uColor, r * 0.6 + r2 * 0.25);
      c = mix(c, vec3(1.0), foam * 0.6 + r * 0.08);
      gl_FragColor = vec4(c, 0.88);
      #include <colorspace_fragment>
    }
  `,
};

function Waterfall({ register }) {
  const sheet = useRef();
  const pool = useRef();
  const light = useRef();
  const { x, z0: wz0, z1: wz1, h, pool: pw } = WATERFALL;
  const wlen = wz1 - wz0;
  const zc = (wz0 + wz1) / 2;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (const m of [sheet.current, pool.current]) {
      m.material.uniforms.uTime.value = t;
      m.material.uniforms.uColor.value.copy(env.water);
    }
    light.current.intensity = 8 + env.lamps * 22 + Math.sin(t * 6) * 0.8;
  });

  return (
    <group>
      {/* slate backing */}
      <Solid register={register} position={[x + 0.25, H / 2, zc]}>
        <boxGeometry args={[0.5, H, wlen + 0.6]} />
        <meshStandardMaterial color="#2b2e33" roughness={0.7} />
      </Solid>
      {/* the lip the water pours from */}
      <mesh position={[x + 0.75, h + 0.55, zc]}>
        <boxGeometry args={[1, 0.22, wlen + 0.4]} />
        <meshStandardMaterial color="#1b1d21" roughness={0.5} />
      </mesh>
      <mesh ref={sheet} position={[x + 0.62, 0.45 + h / 2 + 0.1, zc]} rotation={[0, Math.PI / 2, 0]} renderOrder={3}>
        <planeGeometry args={[wlen, h + 0.2]} />
        <shaderMaterial args={[waterShader]} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {/* pool */}
      <group position={[x + 0.5 + pw / 2, 0, zc]}>
        {[
          [0, 0.25, -(wlen / 2 + 0.25), pw + 0.5, 0.5, 0.3],
          [0, 0.25, wlen / 2 + 0.25, pw + 0.5, 0.5, 0.3],
          [pw / 2 + 0.1, 0.25, 0, 0.3, 0.5, wlen + 0.8],
        ].map(([px, py, pz, sx, sy, sz], i) => (
          <mesh key={i} position={[px, py, pz]}>
            <boxGeometry args={[sx, sy, sz]} />
            <meshStandardMaterial color="#c9c2b6" roughness={0.8} />
          </mesh>
        ))}
        <mesh ref={pool} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.4, 0]}>
          <planeGeometry args={[pw, wlen]} />
          <shaderMaterial args={[poolShader]} transparent toneMapped={false} />
        </mesh>
      </group>
      <Sparkles count={70} scale={[1.4, 1.6, wlen]} position={[x + 1.1, 1, zc]} size={3} speed={0.6} color="#e6f6ff" opacity={0.7} />
      <pointLight ref={light} position={[x + 3, 3, zc]} distance={16} decay={1.5} color="#bfe6ff" />
    </group>
  );
}

function LivingWall({ register }) {
  const tex = leavesTexture();
  const { x, z0: wz0, z1: wz1 } = WATERFALL;
  return (
    <group>
      <Solid register={register} position={[x - 0.15, H / 2, (z0 + z1) / 2]}>
        <boxGeometry args={[0.3, H, D + 0.6]} />
        <meshStandardMaterial color="#e6e0d6" roughness={0.9} />
      </Solid>
      {[
        [z0 + 1.5, wz0 - 0.3],
        [wz1 + 0.3, 14],
      ].map(([a, b]) => (
        <mesh key={a} position={[x + 0.02, H / 2, (a + b) / 2]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[b - a, H - 0.6]} />
          <meshStandardMaterial map={tex} roughness={0.95} />
        </mesh>
      ))}
      <Text font={MONO} fontSize={0.22} color="#e8f3ea" position={[x + 0.06, 8.2, -10]} rotation={[0, Math.PI / 2, 0]} anchorX="center" letterSpacing={0.3}>
        BREATHE · THE WATER RUNS ALL DAY
      </Text>
    </group>
  );
}

/* ---------------------------------- the whole shell ---------------------------------- */

export default function Building({ register }) {
  const glow = glowTexture();
  return (
    <group>
      <Floor />
      <Ceiling />
      <Glass register={register} from={x0} to={x1} axis="x" />
      <Glass register={register} from={z0} to={z1} axis="z" />
      <SouthWall register={register} />
      <LivingWall register={register} />
      <Waterfall register={register} />
      <Pendants spots={[[-15, -6.4], [0, -6.4], [15, -6.4], [12, 3.4], [-25, 19.2], [25, 18.6], [-23.5, 0]]} />
      {/* faint warm pools of light under the pendants */}
      {[[-15, -6.4], [0, -6.4], [15, -6.4], [12, 3.4]].map(([px, pz]) => (
        <mesh key={`${px}${pz}`} rotation={[-Math.PI / 2, 0, 0]} position={[px, 0.01, pz]}>
          <planeGeometry args={[7, 7]} />
          <meshBasicMaterial map={glow} color="#ffd9a3" transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}
