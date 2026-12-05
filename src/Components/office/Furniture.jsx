"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber props */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";
import { furniture } from "./layout";
import { env } from "./timeOfDay";
import { ACCENT, FONT, MONO } from "./Building";

const Mat = ({ color, rough = 0.85, metal = 0, ...rest }) => (
  <meshStandardMaterial color={color} roughness={rough} metalness={metal} {...rest} />
);

const shade = (hex, l) => `#${new THREE.Color(hex).offsetHSL(0, 0, l).getHexString()}`;

/* ---------------------------------- seating ---------------------------------- */

function Sofa({ color, long }) {
  const w = long ? 3.8 : 2.7;
  const cushion = shade(color, 0.04);
  const n = long ? 3 : 2;
  const cw = (w - 0.5) / n;
  return (
    <group>
      <RoundedBox args={[w, 0.36, 1]} radius={0.08} position={[0, 0.2, 0]}>
        <Mat color={color} />
      </RoundedBox>
      {Array.from({ length: n }, (_, i) => (
        <RoundedBox key={i} args={[cw - 0.04, 0.16, 0.78]} radius={0.06} position={[-(w - 0.5) / 2 + cw * (i + 0.5), 0.45, 0.06]}>
          <Mat color={cushion} />
        </RoundedBox>
      ))}
      <RoundedBox args={[w, 0.72, 0.26]} radius={0.1} position={[0, 0.62, -0.38]}>
        <Mat color={color} />
      </RoundedBox>
      {[-1, 1].map((s) => (
        <RoundedBox key={s} args={[0.24, 0.56, 1]} radius={0.08} position={[s * (w / 2 - 0.12), 0.44, 0]}>
          <Mat color={color} />
        </RoundedBox>
      ))}
      {/* throw pillows */}
      {[-1, 1].map((s) => (
        <RoundedBox key={`p${s}`} args={[0.42, 0.38, 0.14]} radius={0.06} position={[s * (w / 2 - 0.5), 0.72, -0.2]} rotation={[-0.25, 0, s * 0.12]}>
          <Mat color={s < 0 ? "#86e39a" : "#ffd23a"} />
        </RoundedBox>
      ))}
    </group>
  );
}

function Armchair({ color }) {
  return (
    <group>
      <RoundedBox args={[1.05, 0.42, 1]} radius={0.1} position={[0, 0.25, 0]}>
        <Mat color={color} />
      </RoundedBox>
      <RoundedBox args={[1.05, 0.8, 0.24]} radius={0.1} position={[0, 0.7, -0.4]}>
        <Mat color={color} />
      </RoundedBox>
      {[-1, 1].map((s) => (
        <RoundedBox key={s} args={[0.2, 0.6, 1]} radius={0.08} position={[s * 0.5, 0.45, 0]}>
          <Mat color={shade(color, -0.04)} />
        </RoundedBox>
      ))}
    </group>
  );
}

function BeanBag({ color }) {
  return (
    <group>
      <mesh position={[0, 0.3, 0]} scale={[0.62, 0.36, 0.62]}>
        <sphereGeometry args={[1, 24, 16]} />
        <Mat color={color} rough={0.95} />
      </mesh>
      <mesh position={[0, 0.5, -0.28]} scale={[0.5, 0.36, 0.26]}>
        <sphereGeometry args={[1, 20, 14]} />
        <Mat color={color} rough={0.95} />
      </mesh>
    </group>
  );
}

function Table() {
  return (
    <group>
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.06, 32]} />
        <Mat color="#b98a5e" rough={0.5} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.1, 0.25, 0.36, 12]} />
        <Mat color="#1d1d20" />
      </mesh>
      {/* a laptop and a book */}
      <mesh position={[-0.15, 0.42, 0.05]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.34, 0.02, 0.24]} />
        <Mat color="#c9ccd2" metal={0.6} rough={0.3} />
      </mesh>
      <mesh position={[0.22, 0.43, -0.1]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[0.2, 0.04, 0.28]} />
        <Mat color="#ef5a24" />
      </mesh>
    </group>
  );
}

function Stool() {
  return (
    <group>
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.07, 20]} />
        <Mat color="#b98a5e" rough={0.5} />
      </mesh>
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.74, 8]} />
        <Mat color="#1d1d20" metal={0.6} rough={0.4} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.03, 20]} />
        <Mat color="#1d1d20" metal={0.6} rough={0.4} />
      </mesh>
    </group>
  );
}

/* ---------------------------------- play + coffee ---------------------------------- */

function PingPong() {
  const ball = useRef();
  const paddles = useRef([]);
  useFrame(({ clock }) => {
    // the ball rallies end to end with a little bounce on each half
    const t = clock.elapsedTime * 0.9;
    const p = t % 2;
    const dir = p < 1 ? 1 : -1;
    const u = p < 1 ? p : p - 1;
    const x = (u * 2 - 1) * 1.45 * dir;
    const bounceU = (u * 2) % 1;
    const y = 0.82 + Math.sin(bounceU * Math.PI) * (u < 0.5 ? 0.32 : 0.22);
    ball.current.position.set(x, y, Math.sin(t * 1.3) * 0.3);
    paddles.current.forEach((pd, i) => {
      if (!pd) return;
      const side = i === 0 ? -1 : 1;
      pd.position.z = Math.sin(t * 1.3) * 0.3;
      pd.rotation.z = side * (0.4 + Math.max(0, Math.cos((x - side * 1.45) * 2)) * 0.5);
    });
  });
  return (
    <group>
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[2.74, 0.05, 1.52]} />
        <Mat color="#1d5f86" rough={0.6} />
      </mesh>
      <mesh position={[0, 0.768, 0]}>
        <boxGeometry args={[2.7, 0.002, 0.02]} />
        <meshBasicMaterial color="#fff" />
      </mesh>
      <mesh position={[0, 0.84, 0]}>
        <boxGeometry args={[0.02, 0.16, 1.7]} />
        <Mat color="#f1f1f1" transparent opacity={0.8} />
      </mesh>
      {[
        [-1.2, -0.65],
        [1.2, -0.65],
        [-1.2, 0.65],
        [1.2, 0.65],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.36, z]}>
          <boxGeometry args={[0.06, 0.72, 0.06]} />
          <Mat color="#1d1d20" />
        </mesh>
      ))}
      <mesh ref={ball}>
        <sphereGeometry args={[0.04, 10, 8]} />
        <meshBasicMaterial color="#ffb347" />
      </mesh>
      {[-1, 1].map((s, i) => (
        <group key={s} ref={(g) => (paddles.current[i] = g)} position={[s * 1.62, 0.95, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.02, 16]} />
            <meshStandardMaterial color={s < 0 ? "#d33" : "#222"} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Steam({ position }) {
  const puffs = useRef([]);
  useFrame(({ clock }) => {
    puffs.current.forEach((m, i) => {
      if (!m) return;
      const p = (clock.elapsedTime * 0.35 + i / 3) % 1;
      m.position.y = p * 0.45;
      m.position.x = Math.sin(p * 6 + i) * 0.03;
      m.scale.setScalar(0.03 + p * 0.07);
      m.material.opacity = Math.sin(p * Math.PI) * 0.35;
    });
  });
  return (
    <group position={position}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => (puffs.current[i] = m)}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshBasicMaterial color="#ffffff" transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function Bar() {
  return (
    <group>
      <RoundedBox args={[4.8, 1.02, 1.1]} radius={0.05} position={[0, 0.51, 0]}>
        <Mat color="#b98a5e" rough={0.55} />
      </RoundedBox>
      <mesh position={[0, 1.04, 0]}>
        <boxGeometry args={[5, 0.06, 1.25]} />
        <Mat color="#f3f1ec" rough={0.25} />
      </mesh>
      {/* espresso machine */}
      <group position={[-1.4, 1.07, -0.25]}>
        <RoundedBox args={[0.8, 0.5, 0.45]} radius={0.05} position={[0, 0.25, 0]}>
          <Mat color="#c7c9cc" metal={0.8} rough={0.25} />
        </RoundedBox>
        <mesh position={[0, 0.25, 0.23]}>
          <planeGeometry args={[0.6, 0.12]} />
          <meshBasicMaterial color={ACCENT} toneMapped={false} />
        </mesh>
      </group>
      {[0.2, 0.75, 1.5].map((x, i) => (
        <group key={x} position={[x, 1.07, 0.15 - i * 0.12]}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.055, 0.045, 0.12, 14]} />
            <Mat color={["#f3f1ec", "#2b2b2e", "#ef5a24"][i]} rough={0.4} />
          </mesh>
          <Steam position={[0, 0.14, 0]} />
        </group>
      ))}
      <Text font={FONT} fontSize={0.3} color="#18181b" position={[0, 0.62, 0.56]} anchorX="center" anchorY="middle">
        coffee &amp; chats
      </Text>
    </group>
  );
}

/* ---------------------------------- greenery ---------------------------------- */

function Tree({ r }) {
  const crown = useRef();
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed;
    crown.current.rotation.z = Math.sin(t * 0.6) * 0.025;
    crown.current.rotation.x = Math.cos(t * 0.5) * 0.02;
  });
  const blobs = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return { p: [Math.cos(a) * r * 0.55, 4.4 + Math.sin(i * 2.1) * 0.5, Math.sin(a) * r * 0.55], s: r * (0.55 + (i % 3) * 0.12), c: ["#3f8f58", "#5fb878", "#2f6b3c"][i % 3] };
      }),
    [r],
  );
  return (
    <group>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[r, r * 1.04, 0.6, 36]} />
        <Mat color="#d6d0c4" rough={0.9} />
      </mesh>
      <mesh position={[0, 0.61, 0]}>
        <cylinderGeometry args={[r - 0.08, r - 0.08, 0.02, 36]} />
        <Mat color="#4a3a2a" />
      </mesh>
      <mesh position={[0, 2.3, 0]}>
        <cylinderGeometry args={[0.1, 0.16, 3.6, 10]} />
        <Mat color="#7a5136" />
      </mesh>
      <group ref={crown} position={[0, 0.5, 0]}>
        {blobs.map((b, i) => (
          <mesh key={i} position={b.p} scale={b.s}>
            <icosahedronGeometry args={[1, 1]} />
            <Mat color={b.c} rough={0.9} flatShading />
          </mesh>
        ))}
        <mesh position={[0, 5.1, 0]} scale={r * 0.7}>
          <icosahedronGeometry args={[1, 1]} />
          <Mat color="#86c98f" rough={0.9} flatShading />
        </mesh>
      </group>
    </group>
  );
}

function Plant({ s }) {
  const leaves = useRef();
  const seed = useMemo(() => Math.random() * 10, []);
  useFrame(({ clock }) => {
    leaves.current.rotation.y = Math.sin(clock.elapsedTime * 0.4 + seed) * 0.08;
    leaves.current.rotation.z = Math.sin(clock.elapsedTime * 0.7 + seed) * 0.03;
  });
  const fronds = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        a: (i / 9) * Math.PI * 2 + Math.random() * 0.3,
        tilt: 0.35 + Math.random() * 0.5,
        len: 0.7 + Math.random() * 0.5,
        c: ["#3f8f58", "#5fb878", "#2f6b3c"][i % 3],
      })),
    [],
  );
  return (
    <group scale={s}>
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.36, 0.27, 0.64, 20]} />
        <Mat color="#e8e2d6" rough={0.7} />
      </mesh>
      <group ref={leaves} position={[0, 0.62, 0]}>
        {fronds.map((f, i) => (
          <group key={i} rotation={[0, f.a, 0]}>
            <group rotation={[f.tilt, 0, 0]}>
              <mesh position={[0, f.len / 2, 0]} scale={[0.17, f.len / 2, 0.05]}>
                <sphereGeometry args={[1, 10, 8]} />
                <Mat color={f.c} rough={0.8} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------------------------------- work ---------------------------------- */

function Desk({ seats }) {
  const screens = useRef([]);
  useFrame(({ clock }) => {
    screens.current.forEach((m, i) => {
      if (m) m.material.opacity = 0.85 + Math.sin(clock.elapsedTime * 2 + i) * 0.05;
    });
  });
  const xs = Array.from({ length: seats }, (_, i) => (i - (seats - 1) / 2) * 2);
  const code = ["#86e39a", "#7aa2ff", "#ffd23a", "#c58bf2", "#ef8a5a", "#5fd3c8"];
  return (
    <group>
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[6.4, 0.05, 1.5]} />
        <Mat color="#f3f1ec" rough={0.35} />
      </mesh>
      {[-3, 3].map((x) => (
        <mesh key={x} position={[x, 0.36, 0]}>
          <boxGeometry args={[0.06, 0.72, 1.3]} />
          <Mat color="#1d1d20" />
        </mesh>
      ))}
      {[-1, 1].flatMap((side) =>
        xs.map((x, i) => {
          const idx = (side + 1) * 2 + i;
          return (
            <group key={`${side}${x}`} position={[x, 0, side * 0.3]} rotation={[0, side > 0 ? Math.PI : 0, 0]}>
              {/* monitor faces the seat on its side */}
              <mesh position={[0, 1.08, 0]}>
                <boxGeometry args={[0.95, 0.56, 0.04]} />
                <Mat color="#151518" />
              </mesh>
              <mesh ref={(m) => (screens.current[idx] = m)} position={[0, 1.08, -0.022]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[0.88, 0.5]} />
                <meshBasicMaterial color={code[idx % code.length]} transparent toneMapped={false} />
              </mesh>
              <mesh position={[0, 0.88, 0]}>
                <boxGeometry args={[0.05, 0.2, 0.05]} />
                <Mat color="#151518" />
              </mesh>
              {/* chair */}
              <group position={[0, 0, -0.85]}>
                <RoundedBox args={[0.55, 0.1, 0.55]} radius={0.04} position={[0, 0.48, 0]}>
                  <Mat color="#2b2b2f" />
                </RoundedBox>
                <RoundedBox args={[0.55, 0.6, 0.08]} radius={0.04} position={[0, 0.85, -0.27]}>
                  <Mat color="#2b2b2f" />
                </RoundedBox>
                <mesh position={[0, 0.24, 0]}>
                  <cylinderGeometry args={[0.03, 0.03, 0.46, 8]} />
                  <Mat color="#888" metal={0.7} />
                </mesh>
              </group>
            </group>
          );
        }),
      )}
    </group>
  );
}

const BOOK_COLORS = ["#ef5a24", "#1b2a8f", "#e9e4da", "#2f6b3c", "#ffd23a", "#151518", "#c58bf2", "#b4643e", "#86e39a", "#3b7be8", "#8a1f2b"];

function Shelf({ w }) {
  const books = useMemo(() => {
    const list = [];
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      let x = -w / 2 + 0.15;
      while (x < w / 2 - 0.25) {
        const bw = 0.05 + Math.random() * 0.06;
        const bh = 0.36 + Math.random() * 0.18;
        if (Math.random() < 0.06) {
          x += 0.25;
          continue;
        }
        list.push({ x: x + bw / 2, y: 0.12 + r * 0.66 + bh / 2, w: bw, h: bh, c: BOOK_COLORS[Math.floor(Math.random() * BOOK_COLORS.length)], tilt: Math.random() < 0.04 ? 0.2 : 0 });
        x += bw + 0.008;
      }
    }
    return list;
  }, [w]);

  const ref = (inst) => {
    if (!inst || inst.userData.done) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const c = new THREE.Color();
    books.forEach((b, i) => {
      q.setFromEuler(new THREE.Euler(0, 0, b.tilt));
      m.compose(new THREE.Vector3(b.x, b.y, 0.05), q, new THREE.Vector3(b.w, b.h, 0.42));
      inst.setMatrixAt(i, m);
      inst.setColorAt(i, c.set(b.c));
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.instanceColor.needsUpdate = true;
    inst.userData.done = true;
  };

  return (
    <group>
      <mesh position={[0, 2.05, -0.3]}>
        <boxGeometry args={[w, 4.1, 0.06]} />
        <Mat color="#5a3d28" />
      </mesh>
      {Array.from({ length: 7 }, (_, r) => (
        <mesh key={r} position={[0, 0.06 + r * 0.66, 0]}>
          <boxGeometry args={[w, 0.05, 0.6]} />
          <Mat color="#8a5e3c" />
        </mesh>
      ))}
      {[-w / 2, -w / 6, w / 6, w / 2].map((x) => (
        <mesh key={x} position={[x, 2.05, 0]}>
          <boxGeometry args={[0.06, 4.1, 0.6]} />
          <Mat color="#8a5e3c" />
        </mesh>
      ))}
      <instancedMesh ref={ref} args={[undefined, undefined, books.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <Mat color="#ffffff" rough={0.8} />
      </instancedMesh>
      <Text font={FONT} fontSize={0.34} color="#18181b" position={[0, 4.65, 0.05]} anchorX="center">
        the library
      </Text>
      <Text font={MONO} fontSize={0.13} color="#55555c" position={[0, 4.3, 0.05]} anchorX="center" letterSpacing={0.2}>
        BUSINESS · DESIGN · STYLE · THE ODD NOVEL
      </Text>
    </group>
  );
}

function Lamp() {
  const shadeRef = useRef();
  useFrame(() => {
    shadeRef.current.material.color.setRGB(1, 0.85, 0.6).multiplyScalar(0.5 + env.lamps * 0.9);
  });
  return (
    <group>
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.6, 8]} />
        <Mat color="#111" metal={0.5} />
      </mesh>
      <mesh ref={shadeRef} position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 0.32, 20, 1, true]} />
        <meshBasicMaterial side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------------------------------- music ---------------------------------- */

function Console() {
  const platter = useRef();
  const notes = useRef([]);
  useFrame(({ clock }, dt) => {
    platter.current.rotation.y -= dt * 3.5; // 33⅓ rpm
    notes.current.forEach((n, i) => {
      if (!n) return;
      const p = (clock.elapsedTime * 0.25 + i / 4) % 1;
      n.position.set(Math.sin(p * 8 + i) * 0.25, 0.3 + p * 1.6, 0);
      n.rotation.z = Math.sin(p * 5 + i) * 0.3;
      const o = Math.sin(p * Math.PI) * 0.9;
      n.children.forEach((c) => (c.material.opacity = o));
    });
  });
  return (
    <group>
      <RoundedBox args={[3.2, 0.7, 0.8]} radius={0.04} position={[0, 0.35, 0]}>
        <Mat color="#8a5e3c" rough={0.6} />
      </RoundedBox>
      <group position={[-0.5, 0.72, 0]}>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.9, 0.08, 0.6]} />
          <Mat color="#1d1d20" rough={0.4} />
        </mesh>
        <group ref={platter} position={[-0.1, 0.09, 0]}>
          <mesh>
            <cylinderGeometry args={[0.26, 0.26, 0.015, 40]} />
            <Mat color="#0b0b0c" rough={0.25} />
          </mesh>
          <mesh position={[0, 0.009, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.005, 24]} />
            <meshBasicMaterial color="#ef5a24" />
          </mesh>
          <mesh position={[0.05, 0.012, 0]}>
            <boxGeometry args={[0.04, 0.004, 0.02]} />
            <meshBasicMaterial color="#ffd23a" />
          </mesh>
        </group>
        <mesh position={[0.28, 0.13, -0.1]} rotation={[0, 0.5, 0]}>
          <boxGeometry args={[0.02, 0.02, 0.36]} />
          <Mat color="#c9ccd2" metal={0.8} rough={0.3} />
        </mesh>
      </group>
      {/* record crate */}
      <group position={[0.9, 0.7, 0]}>
        {Array.from({ length: 8 }, (_, i) => (
          <mesh key={i} position={[(i - 3.5) * 0.045, 0.17, 0]} rotation={[0, 0, (i - 3.5) * 0.04]}>
            <boxGeometry args={[0.02, 0.32, 0.32]} />
            <Mat color={BOOK_COLORS[(i * 3) % BOOK_COLORS.length]} />
          </mesh>
        ))}
      </group>
      {/* floating notes */}
      <group position={[-0.6, 0.8, 0.2]}>
        {["#86e39a", "#ffd23a", "#c58bf2", "#ef5a24"].map((c, i) => (
          <group key={c} ref={(n) => (notes.current[i] = n)}>
            {/* an eighth note: head, stem, flag */}
            <mesh scale={[0.06, 0.045, 0.03]}>
              <sphereGeometry args={[1, 12, 8]} />
              <meshBasicMaterial color={c} transparent depthWrite={false} toneMapped={false} />
            </mesh>
            <mesh position={[0.05, 0.12, 0]}>
              <boxGeometry args={[0.014, 0.24, 0.014]} />
              <meshBasicMaterial color={c} transparent depthWrite={false} toneMapped={false} />
            </mesh>
            <mesh position={[0.09, 0.21, 0]} rotation={[0, 0, -0.6]}>
              <boxGeometry args={[0.09, 0.02, 0.014]} />
              <meshBasicMaterial color={c} transparent depthWrite={false} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
      <Text font={FONT} fontSize={0.3} color="#18181b" position={[0, 2.6, -0.15]} anchorX="center">
        now spinning
      </Text>
      <Text font={MONO} fontSize={0.12} color="#55555c" position={[0, 2.3, -0.15]} anchorX="center" letterSpacing={0.2}>
        AFROBEATS · JAZZ · LO-FI · WHATEVER SHIPS IT
      </Text>
    </group>
  );
}

function Speaker() {
  const cones = useRef([]);
  useFrame(({ clock }) => {
    const beat = Math.pow(Math.max(0, Math.sin(clock.elapsedTime * Math.PI * 2 * 1.9)), 8);
    cones.current.forEach((c) => c && c.scale.setScalar(1 + beat * 0.08));
  });
  return (
    <group>
      <RoundedBox args={[0.8, 1.3, 0.7]} radius={0.04} position={[0, 0.65, 0]}>
        <Mat color="#1d1d20" rough={0.6} />
      </RoundedBox>
      {[0.95, 0.45].map((y, i) => (
        <mesh key={y} ref={(m) => (cones.current[i] = m)} position={[0, y, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[i ? 0.24 : 0.12, i ? 0.24 : 0.12, 0.02, 28]} />
          <Mat color="#3a3a40" rough={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Rug({ w, d, color }) {
  const c = useMemo(() => `#${new THREE.Color(color).lerp(new THREE.Color("#efe9df"), 0.72).getHexString()}`, [color]);
  return (
    <group>
      <RoundedBox args={[w, 0.02, d]} radius={0.01} position={[0, 0.01, 0]}>
        <Mat color={c} rough={1} />
      </RoundedBox>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.022, 0]}>
        <ringGeometry args={[Math.min(w, d) * 0.3, Math.min(w, d) * 0.3 + 0.08, 48]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
    </group>
  );
}

const KINDS = {
  sofa: Sofa,
  armchair: Armchair,
  beanbag: BeanBag,
  table: Table,
  stool: Stool,
  pingpong: PingPong,
  bar: Bar,
  tree: Tree,
  plant: Plant,
  desk: Desk,
  shelf: Shelf,
  lamp: Lamp,
  console: Console,
  speaker: Speaker,
  rug: Rug,
};

export default function Furniture() {
  return (
    <group>
      {furniture.map((f, i) => {
        const C = KINDS[f.kind];
        return (
          <group key={i} position={[f.x, 0, f.z]} rotation={[0, f.rot, 0]}>
            <C {...f} />
          </group>
        );
      })}
    </group>
  );
}
