import { Color, Vector3 } from "three";

// The office follows the visitor's clock. Each phase is a full lighting "look"; the scene eases
// between looks, so switching phase from the HUD feels like time passing, not a cut.

export { PHASES, phaseAt } from "./phase";

// Directions are where the light comes from (world space, not normalised).
// sky: [top, horizon, below-horizon]; lamps/stars/city/moon are 0..1 strengths.
export const LOOKS = {
  morning: {
    label: "Morning",
    greeting: "Good morning. Coffee's on, the sun is coming up over the east windows.",
    sky: ["#6fa6e0", "#ffd6a6", "#b9a7a4"],
    fog: "#e9d3c0",
    sun: { dir: [250, 28, -60], color: "#ffcf96", size: 1, glow: 0.9 },
    key: { color: "#ffd7a8", intensity: 2.1 },
    hemi: { sky: "#fff1e0", ground: "#7a6656", intensity: 1.05 },
    ambient: 0.32,
    lamps: 0.25,
    stars: 0,
    city: 0.08,
    moon: 0.28,
    water: "#8fd0e8",
  },
  afternoon: {
    label: "Afternoon",
    greeting: "Good afternoon. Bright, busy, every screen running.",
    sky: ["#2f7fd8", "#bfe2ff", "#a9bccc"],
    fog: "#cfe4f4",
    sun: { dir: [70, 210, -120], color: "#fff6e6", size: 0.8, glow: 0.6 },
    key: { color: "#fff4e4", intensity: 2.6 },
    hemi: { sky: "#f4f8ff", ground: "#7d7468", intensity: 1.25 },
    ambient: 0.38,
    lamps: 0.12,
    stars: 0,
    city: 0.02,
    moon: 0.14,
    water: "#7fd3f0",
  },
  evening: {
    label: "Evening",
    greeting: "Good evening. Golden hour through the glass; the moon is rising.",
    sky: ["#29295e", "#ff8a5c", "#3a2440"],
    fog: "#5c3a52",
    sun: { dir: [-210, 16, -170], color: "#ff8a4a", size: 1.4, glow: 1.2 },
    key: { color: "#ff9d66", intensity: 1.3 },
    hemi: { sky: "#ffc7a3", ground: "#3d2b33", intensity: 0.75 },
    ambient: 0.26,
    lamps: 0.75,
    stars: 0.35,
    city: 0.65,
    moon: 0.7,
    water: "#6fb4d8",
  },
  night: {
    label: "Night",
    greeting: "Good evening, night owl. The city's lit and the moon is full.",
    sky: ["#03050d", "#16224a", "#070a16"],
    fog: "#0b1124",
    sun: { dir: [0, -100, 0], color: "#000000", size: 0, glow: 0 },
    key: { color: "#9db8ff", intensity: 0.7 },
    hemi: { sky: "#7d8fc9", ground: "#1a1612", intensity: 0.42 },
    ambient: 0.2,
    lamps: 1,
    stars: 1,
    city: 1,
    moon: 1,
    water: "#4f8fd0",
  },
};

// Where the moon hangs: north, through the big glass wall, a little right of the main stage.
export const MOON_POS = [34, 34, -250];

// The look the scene is showing right now, mid-blend. Atmosphere (Scene.jsx) eases it toward the
// target look every frame; everything else reads it in its own useFrame. Render-free on purpose.
export const env = {
  ready: false,
  sky: [new Color(), new Color(), new Color()],
  fog: new Color(),
  sunDir: new Vector3(0, 1, 0),
  sunColor: new Color(),
  sunGlow: 0,
  sunSize: 0,
  keyColor: new Color(),
  keyIntensity: 0,
  hemiSky: new Color(),
  hemiGround: new Color(),
  hemiIntensity: 0,
  ambient: 0,
  lamps: 0,
  stars: 0,
  city: 0,
  moon: 0,
  water: new Color(),
};

const tmp = new Color();
const tmpV = new Vector3();

// Ease env toward a look. k = 1 snaps.
export function blendEnv(look, k) {
  const num = (key, v) => (env[key] += (v - env[key]) * k);
  const col = (c, hex) => c.lerp(tmp.set(hex), k);
  look.sky.forEach((hex, i) => col(env.sky[i], hex));
  col(env.fog, look.fog);
  env.sunDir.lerp(tmpV.set(...look.sun.dir).normalize(), k).normalize();
  col(env.sunColor, look.sun.color);
  num("sunGlow", look.sun.glow);
  num("sunSize", look.sun.size);
  col(env.keyColor, look.key.color);
  num("keyIntensity", look.key.intensity);
  col(env.hemiSky, look.hemi.sky);
  col(env.hemiGround, look.hemi.ground);
  num("hemiIntensity", look.hemi.intensity);
  num("ambient", look.ambient);
  num("lamps", look.lamps);
  num("stars", look.stars);
  num("city", look.city);
  num("moon", look.moon);
  col(env.water, look.water);
  env.ready = true;
}
