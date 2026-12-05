"use client";
/* eslint-disable react/no-unknown-property -- react-three-fiber props */

import { useCallback, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Sky from "./Sky";
import Building from "./Building";
import Furniture from "./Furniture";
import Screens from "./Screens";
import { Colleagues, Walker } from "./People";
import { LOOKS, MOON_POS, blendEnv, env } from "./timeOfDay";
import { WATERFALL } from "./layout";
import { player } from "./input";
import { setAmbience } from "./audio";

// Interior lamps: they barely matter at noon and carry the room at night.
const LAMPS = [
  [-15, 6.2, -6],
  [15, 6.2, -6],
  [0, 6.2, -6],
  [0, 6.5, 11],
  [-24, 6, 14],
];

function Atmosphere({ phase }) {
  const hemi = useRef();
  const amb = useRef();
  const key = useRef();
  const lamps = useRef([]);
  const { scene } = useThree();
  const moonDir = useMemo(() => new THREE.Vector3(...MOON_POS).normalize(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    blendEnv(LOOKS[phase], env.ready ? 1 - Math.exp(-Math.min(dt, 0.1) * 2.2) : 1);
    hemi.current.color.copy(env.hemiSky);
    hemi.current.groundColor.copy(env.hemiGround);
    hemi.current.intensity = env.hemiIntensity;
    amb.current.intensity = env.ambient;
    // key light: the sun by day, the moon by night
    dir.copy(env.sunDir).lerp(moonDir, env.stars).normalize();
    key.current.position.copy(dir).multiplyScalar(60);
    key.current.color.copy(env.keyColor);
    key.current.intensity = env.keyIntensity;
    scene.fog.color.copy(env.fog);
    lamps.current.forEach((l) => l && (l.intensity = 3 + env.lamps * 34));
  });

  return (
    <>
      <fog attach="fog" args={["#000000", 70, 560]} />
      <hemisphereLight ref={hemi} />
      <ambientLight ref={amb} />
      <directionalLight ref={key} />
      {LAMPS.map((p, i) => (
        <pointLight key={i} ref={(l) => (lamps.current[i] = l)} position={p} distance={30} decay={1.3} color="#ffd9a3" />
      ))}
    </>
  );
}

// Water louder by the waterfall, music louder in the listening corner.
function Soundscape() {
  const last = useRef(0);
  useFrame(({ clock }) => {
    if (clock.elapsedTime - last.current < 0.2) return;
    last.current = clock.elapsedTime;
    const near = (x, z, r) => Math.pow(Math.max(0, 1 - Math.hypot(player.x - x, player.z - z) / r), 1.5);
    setAmbience(0.08 + near(WATERFALL.x, 0, 30) * 0.9, 0.12 + near(25, 19, 18) * 0.88);
  });
  return null;
}

export default function Scene({ phase, onOpen, onZone, onNear }) {
  const wallsRef = useRef([]);
  const register = useCallback((m) => m && !wallsRef.current.includes(m) && wallsRef.current.push(m), []);

  return (
    <>
      <Atmosphere phase={phase} />
      <Sky />
      <Building register={register} />
      <Furniture />
      <Screens onOpen={onOpen} />
      <Colleagues />
      <Walker wallsRef={wallsRef} onZone={onZone} onNear={onNear} />
      <Soundscape />
    </>
  );
}
