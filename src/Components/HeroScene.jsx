"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber JSX uses Three.js props (intensity, position, args, …) */

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { MathUtils } from "three";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ACCENT = "#86e39a";

// Points scattered on a thin spherical shell around the core shape.
const useShellPoints = (count, inner, outer) =>
  useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = inner + Math.random() * (outer - inner);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [count, inner, outer]);

const Sculpture = ({ still }) => {
  const group = useRef();
  const shell = useRef();
  const dust = useRef();
  const points = useShellPoints(500, 2.2, 3.2);

  useFrame((state, delta) => {
    // Ease the whole piece toward the pointer for a parallax feel.
    const { x, y } = state.pointer;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, x * 0.45, 2.5, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -y * 0.3, 2.5, delta);

    if (still) return;
    shell.current.rotation.y += delta * 0.12;
    shell.current.rotation.z += delta * 0.04;
    dust.current.rotation.y -= delta * 0.03;
  });

  return (
    <group ref={group}>
      <Float speed={still ? 0 : 1.4} rotationIntensity={0.5} floatIntensity={0.7}>
        <mesh>
          <icosahedronGeometry args={[1.25, 48]} />
          <MeshDistortMaterial
            color="#4a4a58"
            roughness={0.3}
            metalness={0.15}
            distort={0.38}
            speed={still ? 0 : 1.5}
          />
        </mesh>
      </Float>

      <mesh ref={shell}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.16} />
      </mesh>

      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ededef" size={0.018} transparent opacity={0.55} sizeAttenuation />
      </points>
    </group>
  );
};

const HeroScene = () => {
  const container = useRef(null);
  const inView = useInView(container, { margin: "100px" });
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  return (
    <motion.div
      ref={container}
      aria-hidden
      className="h-full w-full"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={ready ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={inView ? "always" : "never"}
        eventSource={document.body}
        eventPrefix="client"
        onCreated={() => setReady(true)}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-3, -1.5, 2.5]} color={ACCENT} intensity={28} />
        <pointLight position={[3, -2.5, -2]} color="#7aa7ff" intensity={18} />
        <Sculpture still={reduce} />
      </Canvas>
    </motion.div>
  );
};

export default HeroScene;
