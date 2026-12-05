import { projects } from "../../data/projects";

// Floor plan of the office: one big open hall high above the city.
//   north (-z)  floor-to-ceiling glass: the skyline and the moon
//   east  (+x)  glass too: the morning sun comes in here
//   west  (-x)  living wall with the indoor waterfall
//   south (+z)  entrance, library corner, listening corner
// Every piece of furniture is placed here once; Scene draws it and the walker collides with it.

export const HALL = { x0: -32, x1: 32, z0: -22, z1: 22, h: 9 };
export const PLAYER_R = 0.45;
export const SPAWN = { x: 0, z: 18.5, yaw: 0 };

// Local pod coordinates → world. Local +z is the way the screen faces.
export function toWorld(cx, cz, rot, lx, lz) {
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  return [cx + lx * c + lz * s, cz - lx * s + lz * c];
}

/* ---------------------------------- screens ---------------------------------- */

// [project name, x, z, facing (rotY), featured]
const SCREEN_SPOTS = [
  ["NkiruFlow", -15, -13, 0, true],
  ["Nkiru Core", 0, -13, 0, true],
  ["StackUp", 15, -13, 0, true],
  ["Sure Fund", 28, -4.5, -Math.PI / 2, false],
  ["Iyoonuoluwa Raji", 28, 4.5, -Math.PI / 2, false],
  ["Stylcon Marketplace", -24, 13, Math.PI, false],
  ["FileDrive", -12, 13, Math.PI, false],
  ["First Collections", 12, 13, Math.PI, false],
  ["MovieBox", 24, 13, Math.PI, false],
];

// Screen order follows the projects list, so screen ids double as project numbers.
const order = (name) => projects.findIndex((p) => p.name === name);
export const screens = [...SCREEN_SPOTS]
  .sort((a, b) => order(a[0]) - order(b[0]))
  .map(([name, x, z, rot, featured], i) => {
  const project = projects.find((p) => p.name === name);
  if (!project) throw new Error(`office/layout: no project named "${name}"`);
  const w = featured ? 6.4 : 4;
  const h = (w * 9) / 16;
  const [nx, nz] = [Math.sin(rot), Math.cos(rot)];
  const view = featured ? 7.5 : 5.2; // where you stand to watch it
  return {
    id: i,
    project,
    x,
    z,
    rot,
    featured,
    w,
    h,
    y: featured ? 1.5 + h / 2 : 1.25 + h / 2, // screen centre height
    normal: { x: nx, z: nz },
    spot: { x: x + nx * view, z: z + nz * view, yaw: Math.atan2(nx, nz) },
  };
});

/* ---------------------------------- furniture ---------------------------------- */
// Each item: kind, x, z, rot (local +z is its "front").

const furniture = [];
const add = (kind, x, z, rot = 0, extra = {}) => furniture.push({ kind, x, z, rot, ...extra });

for (const s of screens) {
  const at = (lx, lz) => toWorld(s.x, s.z, s.rot, lx, lz);
  if (s.featured) {
    // two sofas angled toward the screen, a rug and a low table between them
    const [ax, az] = at(-2.9, 6.6);
    const [bx, bz] = at(2.9, 6.6);
    const [rx, rz] = at(0, 6.2);
    add("rug", rx, rz, s.rot, { w: 9, d: 5.2, color: s.project.color });
    add("sofa", ax, az, s.rot + Math.PI + 0.32, { color: "#e9e4da" });
    add("sofa", bx, bz, s.rot + Math.PI - 0.32, { color: "#e9e4da" });
    const [tx, tz] = at(0, 5.1);
    add("table", tx, tz, s.rot);
  } else {
    const [ax, az] = at(-1.7, 4.2);
    const [bx, bz] = at(1.7, 4.2);
    add("beanbag", ax, az, s.rot + Math.PI + 0.3, { color: s.project.color });
    add("beanbag", bx, bz, s.rot + Math.PI - 0.3, { color: "#ece6d9" });
  }
}

// Waterfall lounge, facing the water
add("sofa", -22.6, 0, -Math.PI / 2, { color: "#2f6f5e", long: true });
add("beanbag", -25, -4.2, -Math.PI / 2 - 0.5, { color: "#f2b84b" });
add("beanbag", -25, 4.2, -Math.PI / 2 + 0.5, { color: "#e86f4c" });

// Ping-pong (west) and the coffee bar (east) either side of the central walk
add("pingpong", -12, 3, 0);
add("bar", 12, 3.4, 0);
add("stool", 10.6, 4.6, 0);
add("stool", 12, 4.6, 0);
add("stool", 13.4, 4.6, 0);

// Tree islands framing the view from the entrance
add("tree", -6, 4.5, 0, { r: 1.7 });
add("tree", 6, 4.5, 0, { r: 1.7 });
add("tree", -29, -18.5, 0, { r: 1.4 });
add("tree", 29.2, 9.5, 0, { r: 1.2 });

// Hot desks (north-east), facing north toward the glass
add("desk", 25.5, -17, 0, { seats: 3 });
add("desk", 25.5, -11.5, 0, { seats: 3 });

// Library corner (south-west): a wall of books and two armchairs
add("shelf", -25, 21.55, Math.PI, { w: 11 });
add("armchair", -27.5, 18.6, Math.PI + 0.25, { color: "#b4643e" });
add("armchair", -22.5, 18.6, Math.PI - 0.25, { color: "#5c6f8a" });
add("lamp", -25, 19.4, 0);

// Listening corner (south-east): turntable, speakers, cushions
add("console", 25, 21.2, Math.PI);
add("speaker", 20.8, 21.2, Math.PI);
add("speaker", 29.2, 21.2, Math.PI);
add("beanbag", 23.3, 18.4, Math.PI + 0.3, { color: "#86e39a" });
add("beanbag", 26.7, 18.4, Math.PI - 0.3, { color: "#c58bf2" });

// Potted plants everywhere
for (const [x, z, s] of [
  [-31, -9, 1.2], [-31, 9, 1.2], [-31, 15, 1], [-20.5, -19.5, 1], [-8, -20.5, 0.9], [8, -20.5, 0.9],
  [21, -20.5, 1.1], [31, -6, 1], [31, 4.5, 0.9], [-4.6, 20.8, 1], [4.6, 20.8, 1], [-17.5, 20.8, 0.9],
  [17.5, 20.8, 0.9], [-18, 8.2, 0.8], [18, 8.2, 0.8], [-31, -14.5, 1], [20.5, -8, 0.8], [-8, -6, 0.8], [8, -6, 0.8],
]) {
  add("plant", x, z, (x * 7 + z * 3) % 6, { s });
}

export { furniture };

// Footprints (half-width, half-depth in local space) per kind.
const FOOT = {
  sofa: (f) => [f.long ? 1.9 : 1.35, 0.55],
  beanbag: () => [0.55, 0.55],
  table: () => [0.7, 0.4],
  pingpong: () => [1.45, 0.85],
  bar: () => [2.4, 0.6],
  stool: () => [0.22, 0.22],
  desk: () => [3.2, 1.5], // table plus the chairs on both sides
  shelf: (f) => [f.w / 2, 0.35],
  armchair: () => [0.55, 0.55],
  console: () => [1.6, 0.4],
  speaker: () => [0.4, 0.4],
};

/* ---------------------------------- the waterfall ---------------------------------- */

export const WATERFALL = { x: HALL.x0, z0: -5, z1: 5, h: 7.4, pool: 3 }; // pool reaches x0 + pool

/* ---------------------------------- collision ---------------------------------- */

const boxes = []; // oriented boxes: { x, z, rot, hw, hd }
const circles = []; // { x, z, r }

for (const f of furniture) {
  if (f.kind === "rug" || f.kind === "lamp") continue;
  if (f.kind === "tree") circles.push({ x: f.x, z: f.z, r: f.r });
  else if (f.kind === "plant") circles.push({ x: f.x, z: f.z, r: 0.45 * f.s });
  else {
    const [hw, hd] = FOOT[f.kind](f);
    boxes.push({ x: f.x, z: f.z, rot: f.rot, hw, hd });
  }
}
for (const s of screens) boxes.push({ x: s.x, z: s.z, rot: s.rot, hw: s.w / 2 + 0.2, hd: 0.45 });
boxes.push({
  x: WATERFALL.x + WATERFALL.pool / 2,
  z: (WATERFALL.z0 + WATERFALL.z1) / 2,
  rot: 0,
  hw: WATERFALL.pool / 2,
  hd: (WATERFALL.z1 - WATERFALL.z0) / 2 + 0.3,
});

function inBox(x, z, b, pad) {
  const c = Math.cos(b.rot);
  const s = Math.sin(b.rot);
  const dx = x - b.x;
  const dz = z - b.z;
  const lx = dx * c - dz * s;
  const lz = dx * s + dz * c;
  return Math.abs(lx) < b.hw + pad && Math.abs(lz) < b.hd + pad;
}

export function canStand(x, z) {
  const m = PLAYER_R + 0.15;
  if (x < HALL.x0 + m || x > HALL.x1 - m || z < HALL.z0 + m || z > HALL.z1 - m) return false;
  for (const c of circles) if (Math.hypot(x - c.x, z - c.z) < c.r + PLAYER_R) return false;
  for (const b of boxes) if (inBox(x, z, b, PLAYER_R)) return false;
  return true;
}

/* ---------------------------------- zones (HUD label) ---------------------------------- */

const ZONES = [
  { name: "Main stage", sub: "Featured work", rect: [-22, 22, -22, -3] },
  { name: "Waterfall lounge", sub: "Sit, listen, breathe", rect: [-32, -19, -8, 8] },
  { name: "Hot desks", sub: "Heads down, shipping", rect: [21, 32, -22, -8] },
  { name: "East pods", sub: "More work", rect: [19, 32, -8, 7] },
  { name: "Library", sub: "Business, design, the odd novel", rect: [-32, -18, 16, 22] },
  { name: "Listening corner", sub: "Afrobeats, jazz, lo-fi", rect: [18, 32, 16, 22] },
  { name: "Coffee bar", sub: "Fuel", rect: [8, 16, 0, 7] },
  { name: "Games", sub: "First to eleven", rect: [-16, -8, 0, 7] },
  { name: "Project pods", sub: "More work", rect: [-32, 32, 7, 16] },
  { name: "Lobby", sub: "Welcome in", rect: [-8, 8, 7, 22] },
];
export const zoneAt = (x, z) =>
  ZONES.find(({ rect: [x0, x1, z0, z1] }) => x >= x0 && x <= x1 && z >= z0 && z <= z1) ?? null;

/* ---------------------------------- people ---------------------------------- */
// Colleagues sitting around the office. Seats are worked out from the furniture they sit on.

const seatOn = (f, lx, lz, y) => {
  const [x, z] = toWorld(f.x, f.z, f.rot, lx, lz);
  return { x, z, rot: f.rot, y };
};
const find = (kind, i = 0) => furniture.filter((f) => f.kind === kind)[i];

const LOOKS = [
  { skin: "#3b2417", top: "#f1eee8", legs: "#2a2d35", hair: "#141010", style: "afro" },
  { skin: "#6b3f26", top: "#2f9a5a", legs: "#1c1c1c", hair: "#ffd23a", style: "wrap" },
  { skin: "#8a5634", top: "#c8231b", legs: "#e5dccb", hair: "#111111", style: "cap" },
  { skin: "#4a2c1b", top: "#5b7790", legs: "#2a2a2a", hair: "#141010", style: "low" },
  { skin: "#f0c8a0", top: "#ffd23a", legs: "#2b3a55", hair: "#6b3a1e", style: "bun" },
  { skin: "#2e1b12", top: "#7b3fa0", legs: "#1a1a1a", hair: "#0e0b09", style: "low" },
  { skin: "#9a6440", top: "#e07a2f", legs: "#ece6d9", hair: "#1b1310", style: "afro" },
  { skin: "#c58c5c", top: "#1d1d1d", legs: "#3c4a3c", hair: "#2a1a10", style: "bun" },
];

const sofas = furniture.filter((f) => f.kind === "sofa");
const desks = furniture.filter((f) => f.kind === "desk");

// Desk chairs sit 1.15 m either side of the desk's centre line, at x = -2, 0, 2.
export const people = [
  { ...seatOn(sofas[0], 0.5, 0.05, 0.52), pose: "watch", look: LOOKS[0] },
  { ...seatOn(sofas[3], -0.6, 0.05, 0.52), pose: "watch", look: LOOKS[1] },
  { ...seatOn(sofas[4], -0.4, 0.05, 0.52), pose: "watch", look: LOOKS[4] },
  { ...seatOn(sofas[6], 0.9, 0.05, 0.52), pose: "read", look: LOOKS[5] },
  { ...seatOn(desks[0], -2, 1.15, 0.53), rot: Math.PI, pose: "type", look: LOOKS[3] },
  { ...seatOn(desks[0], 2, -1.15, 0.53), rot: 0, pose: "type", look: LOOKS[2] },
  { ...seatOn(desks[1], 0, 1.15, 0.53), rot: Math.PI, pose: "type", look: LOOKS[7] },
  { ...seatOn(find("armchair", 1), 0, 0.05, 0.48), pose: "read", look: LOOKS[6] },
  { ...seatOn(furniture.filter((f) => f.kind === "beanbag").at(-2), 0, 0.1, 0.45), pose: "vibe", look: LOOKS[2] },
];
