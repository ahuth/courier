import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(57, 1, 0.07, 240);
const renderer = new T.WebGLRenderer({ antialias: true });
document.body.append(renderer.domElement);
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
resize();
window.onresize = resize;
scene.background = new T.Color(0xffefd1);
scene.fog = new T.FogExp2(0xffefda, 0.014);
const sky = new T.Mesh(
  new T.SphereGeometry(180, 32, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    vertexShader:
      "varying float h; void main(){h=position.y/180.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:
      "varying float h; void main(){gl_FragColor=vec4(mix(vec3(1.,.89,.68),vec3(.12,.61,.96),smoothstep(-.09,.47,h)),1.);\n#include <colorspace_fragment>\n}",
  }),
);
scene.add(sky);
scene.add(new T.HemisphereLight(0xfff9ed, 0xd4c2ee, 1.65));
const sun = new T.DirectionalLight(0xffebbf, 2.1);
sun.position.set(-35, 54, 22);
scene.add(sun);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -46,
  right: 46,
  top: 46,
  bottom: -46,
  far: 140,
});
sun.shadow.normalBias = 0.035;
sun.shadow.bias = -0.00025;
const world = new T.Group();
scene.add(world);
let seed = 142;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pi = Math.PI,
  { sin, cos, hypot } = Math;
const mats = new Map();
function mesh(g, c, x, y, z, parent = world) {
  if (!mats.has(c))
    mats.set(c, new T.MeshStandardMaterial({ color: c, flatShading: true }));
  const o = new T.Mesh(g, mats.get(c));
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  parent.add(o);
  return o;
}
const cyl = (x, y, z, r, b, h, c, n = 12, p) =>
  mesh(new T.CylinderGeometry(r, b, h, n), c, x, y, z, p);
const box = (x, y, z, w, h, d, c, p) =>
  mesh(new T.BoxGeometry(w, h, d), c, x, y, z, p);
function ball(x, y, z, w, h, d, c, p, detail = 0) {
  const o = mesh(new T.DodecahedronGeometry(1, detail), c, x, y, z, p);
  o.scale.set(w, h, d);
  return o;
}
const sea = mesh(new T.PlaneGeometry(400, 400), 0x37bfc6, 0, -4, 0, scene);
sea.rotation.x = -pi / 2;
sea.castShadow = false;
for (let i = 0; i < 420; i++)
  box(
    rand() * 150 - 75,
    -3.98,
    rand() * 150 - 75,
    rand() * 3,
    0.015,
    0.09,
    0x9ceadf,
  );
for (let i = 0; i < 34; i++) {
  const a = i * 2.4,
    r = 65 + rand() * 45,
    x = r * sin(a),
    z = r * cos(a),
    h = 6 + rand() * 26;
  cyl(x, h / 2 - 6, z, 3 + rand() * 6, 14, h, 0x6398a5, 8);
  for (let j = 0; j < 5; j++)
    ball(
      x + j * 4,
      28 + sin(i) * 8 + rand() * 2,
      z,
      7,
      2 + rand() * 3,
      4,
      0xfff9eb,
    );
}
const platforms = [],
  walls = [],
  gems = [];
function land(x, z, y, r, color = 0x91c953) {
  platforms.push({ x, z, y, r });
  cyl(x, (y - 6) / 2 - 0.25, z, r * 0.98, r * 0.87, y + 5.5, 0x886558, 32);
  cyl(x, y - 0.55, z, r * 0.99, r, 0.45, 0xc48b61, 32);
  cyl(x, y - 0.22, z, r, r * 0.99, 0.44, color, 32);
  for (let i = 0; i < r * 2; i++) {
    const a = rand() * pi * 2,
      s = 0.25 + rand() * 0.65;
    ball(
      x + sin(a) * (r - 0.28),
      y - 1.2 - rand() * 2,
      z + cos(a) * (r - 0.28),
      s,
      1.2,
      s,
      0xa47863,
    );
  }
}
land(0, 15, 0, 14);
land(-13, 4, 0, 11);
land(13, 3, 0, 12);
land(0, 0, 1.45, 7);
land(-7, -8, 3, 6);
land(4, -10, 4.5, 6);
land(0, -19, 6, 8);
land(-13, -20, 4.4, 7);
land(-21, -12, 2.9, 6);
land(-21, -3, 1.45, 5);
land(17, -8, 1.6, 5);
land(15, -16, 3.2, 4);
land(11, -22, 4.7, 3);
land(-4, -27, 7.6, 5);
land(3, -31, 9.2, 5);
land(11, -31, 10.8, 4);
land(18, -29, 12.4, 5);
land(23, 12, 1.5, 3);
land(30, 10, 3, 2.5);
land(36, 4, 4.5, 4);
land(-18, 17, 1.5, 4);
land(-26, 15, 3, 3);
land(-32, 10, 4.5, 4);
land(-31, 0, 6, 3);
land(-30, -9, 5, 3);
const dist = (x, z, p) => hypot(x - p.x, z - p.z);
function floor(x, z, margin = 0) {
  let y = -20;
  for (const p of platforms)
    if (p.y > y && dist(x, z, p) < p.r + margin) y = p.y;
  return y;
}
function tree(x, z, s, orange = false) {
  const y = floor(x, z);
  if (y < 0) return;
  walls.push({ x, z, y: y + 3 * s, r: 0.24 * s });
  cyl(x, y + 1.5 * s, z, 0.16 * s, 0.32 * s, 3 * s, 0x683e37, 7);
  if (orange) {
    for (let i = 0; i < 6; i++)
      ball(
        x + sin(i * 2) * s,
        y + (3 + i * 0.29) * s,
        z + cos(i * 2) * s,
        1.5 * s,
        1.45 * s,
        1.4 * s,
        [0xeb6339, 0xff9035, 0xffb633][i >> 1],
      );
  } else
    for (let i = 0; i < 3; i++)
      cyl(
        x,
        y + (2.2 + i * 0.94) * s,
        z,
        0,
        (1.55 - i * 0.23) * s,
        2.7 * s,
        [0x126657, 0x20825c, 0x42a65c][i],
        8,
      );
}
for (const [x, z, s, o] of [
  [-7, 15, 1.45, 1],
  [8, 13, 1.6],
  [10, 15, 1],
  [-10, 11, 1],
  [-5, 5, 0.95],
  [6, 4, 1, 1],
  [-16, 3, 1.6, 1],
  [17, 1, 1.5],
  [-19, -13, 1.3],
  [-15, -21, 1.2, 1],
  [7, -13, 0.9],
  [-3, -20, 1.4],
  [20, -31, 1],
  [37, 2, 1, 1],
  [-33, 9, 1],
  [-8, 22, 1],
  [9, 21, 1, 1],
])
  tree(x, z, s, o);
for (const p of platforms) {
  for (let i = 0; i < p.r * p.r * 1.6; i++) {
    const a = rand() * pi * 2,
      r = Math.sqrt(rand()) * (p.r - 0.36),
      x = p.x + r * sin(a),
      z = p.z + r * cos(a),
      y = p.y;
    if (floor(x, z) !== y || (z > 3 && Math.abs(x - sin(z * 0.42) * 1.2) < 1.8))
      continue;
    const s = 0.1 + rand() * 0.23;
    if (rand() < 0.1)
      ball(x, y, z, s * 1.6, s, s * 1.3, rand() < 0.5 ? 0x799348 : 0x9c9880);
    else
      for (let j = -1; j <= 1; j++) {
        cyl(
          x + j * 0.105,
          y + s * 0.4,
          z,
          0,
          0.06,
          s,
          rand() < 0.5 ? 0x529735 : 0xc3df52,
          4,
        ).rotation.z = -j * 0.38;
        if (j === 0 && rand() < 0.26)
          ball(
            x,
            y + s,
            z,
            0.105,
            0.095,
            0.1,
            rand() < 0.5 ? 0xffc72f : 0xfff5d9,
          );
      }
  }
}
for (let z = 5; z < 24; z += 0.45) {
  const x = sin(z * 0.42) * 1.2;
  cyl(x, 0.009, z, 1.45 + rand() * 0.32, 1.5, 0.015, 0xe7bd72, 12);
  for (let j = 0; j < 3; j++)
    ball(x + rand() * 3 - 1.5, 0.024, z, 0.12, 0.025, 0.07, 0xffdf91);
}
const cream = 0xffe8bb,
  brown = 0x623933,
  red = 0xd53623;
function mill(x, z, s) {
  const y = floor(x, z);
  walls.push({ x, z, y: y + 7 * s, r: 1.65 * s });
  cyl(x, y + 3 * s, z, 1.22 * s, 1.85 * s, 6 * s, cream, 14);
  cyl(x, y + 7 * s, z, 0, 2 * s, 2.5 * s, red);
  for (let i = 0; i < 3; i++)
    cyl(
      x,
      y + (0.3 + i * 2.7) * s,
      z,
      (1.92 - i * 0.28) * s,
      (1.92 - i * 0.28) * s,
      0.22 * s,
      brown,
      14,
    );
  box(x, y + s, z + 1.73 * s, s, 2 * s, 0.2 * s, brown);
  const rotor = new T.Group();
  scene.add(rotor);
  rotor.position.set(x, y + 5 * s, z + 2 * s);
  rotor.scale.setScalar(s);
  for (let i = 0; i < 4; i++) {
    const arm = new T.Group();
    arm.rotation.z = (i * pi) / 2;
    rotor.add(arm);
    box(0, 2.2, 0, 0.14, 4.5, 0.16, brown, arm);
    box(0.51, 2.94, 0, 0.9, 3, 0.1, cream, arm);
    box(0.51, 4.13, 0.01, 0.92, 0.36, 0.12, red, arm);
  }
  ball(0, 0, 0.1, 0.43, 0.43, 0.4, brown, rotor);
  return rotor;
}
const rotor = mill(1, -19, 1.1);
for (const [x, z] of [
  [-3, 10],
  [3, 10],
  [-10, -5],
  [13, -16],
  [18, -28],
  [-29, 0],
  [35, 5],
]) {
  const y = floor(x, z);
  cyl(x, y + 1.6, z, 0.05, 0.085, 3.2, brown, 7);
  ball(x, y + 3.22, z, 0.13, 0.13, 0.13, 0xffcd42);
  box(x + 0.6, y + 2.78, z, 1.2, 0.62, 0.06, red);
  box(x + 0.25, y + 2.78, z, 0.16, 0.63, 0.07, cream);
}
for (const [x, z] of [
  [-1.75, 11],
  [0, 1],
  [-9, -8],
  [-21, -1],
  [-22, -13],
  [-12, -23],
  [5, -9],
  [17, -8],
  [11, -22],
  [1, -15],
  [-5, -28],
  [18, -27],
  [30, 10],
  [36, 5],
  [-26, 15],
  [-32, 11],
  [-31, 0],
  [-30, -9],
  [14, 6],
  [-14, 6],
]) {
  const y = floor(x, z) + 1.05;
  const group = new T.Group();
  scene.add(group);
  group.position.set(x, y, z);
  const star = mesh(new T.OctahedronGeometry(0.4), 0xffaa00, 0, 0, 0, group);
  star.scale.set(1, 1.55, 0.68);
  star.material.emissive.setHex(0xff8800);
  const halo = mesh(
    new T.TorusGeometry(0.69, 0.029, 6, 36),
    0xffe25c,
    0,
    0,
    0,
    group,
  );
  halo.material.emissive.setHex(0xffbf22);
  gems.push({ x, y, z, group, star });
}
document.querySelector("#total").textContent = "/ " + gems.length;
// Batch stationary geometry by material.
const batches = new Map();
world.updateMatrixWorld();
for (const o of world.children) {
  let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
  g.applyMatrix4(o.matrixWorld);
  if (!batches.has(o.material)) batches.set(o.material, []);
  batches.get(o.material).push(g);
}
world.clear();
for (const [material, gs] of batches) {
  const m = new T.Mesh(mergeGeometries(gs), material);
  m.castShadow = m.receiveShadow = true;
  world.add(m);
}
batches.clear();
const fox = new T.Group();
scene.add(fox);
const fur = 0xf27623,
  ink = 0x372630;
const body = (...args) => ball(...args, fox, 1);
body(0, 0.75, 0, 0.39, 0.49, 0.33, fur);
body(0, 1.4, 0, 0.56, 0.49, 0.46, fur);
body(0, 1.29, -0.34, 0.4, 0.23, 0.24, cream);
body(0, 1.33, -0.57, 0.09, 0.07, 0.065, ink);
const legs = [],
  arms = [];
for (const i of [-1, 1]) {
  cyl(i * 0.34, 1.86, 0, 0.025, 0.23, 0.55, ink, 5, fox).rotation.z = -i * 0.19;
  cyl(i * 0.34, 1.83, -0.04, 0.015, 0.215, 0.41, fur, 5, fox).rotation.z =
    -i * 0.19;
  body(i * 0.23, 1.48, -0.407, 0.046, 0.083, 0.04, ink);
  legs.push(body(i * 0.19, 0.245, -0.045, 0.155, 0.255, 0.19, ink));
  arms.push(body(i * 0.415, 0.76, 0, 0.113, 0.267, 0.14, fur));
}
body(0, 1.066, 0, 0.464, 0.142, 0.41, red);
const scarf = box(-0.29, 0.95, 0.55, 0.23, 0.09, 0.69, red, fox);
box(0, 0.78, 0.34, 0.54, 0.53, 0.25, 0x75422a, fox);
box(0, 0.88, 0.48, 0.56, 0.24, 0.07, 0xd8913e, fox);
box(0, 0.79, 0.53, 0.1, 0.13, 0.04, 0xffdc66, fox);
const tail = new T.Group();
fox.add(tail);
tail.position.set(0, 0.44, 0.23);
ball(0, 0, 0.39, 0.206, 0.21, 0.43, fur, tail);
ball(0, 0, 0.73, 0.163, 0.17, 0.24, cream, tail);
const shadow = mesh(new T.CircleGeometry(0.51, 32), ink, 0, 0, 0, scene);
shadow.material = new T.MeshBasicMaterial({
  color: 0x392630,
  transparent: true,
  opacity: 0.27,
  depthWrite: false,
});
shadow.rotation.x = -pi / 2;
shadow.castShadow = false;
const obstacles = [...platforms, ...walls];
const keys = new Set(),
  p = fox.position,
  v = new T.Vector3(),
  target = new T.Vector3();
let yaw = 0,
  pitch = 0.135,
  ground = true,
  jumps = 0,
  grace = 0,
  buffer = 0,
  long = false,
  step = 0,
  count = 0;
let safe = new T.Vector3(0, 0, 18);
function reset(home) {
  if (home) {
    safe.set(0, 0, 18);
    yaw = 0;
    pitch = 0.135;
    fox.rotation.y = 0;
  }
  p.copy(safe);
  target.copy(p);
  v.setScalar(0);
  ground = true;
  jumps = buffer = 0;
  long = false;
}
reset(true);
onkeydown = (e) => {
  keys.add(e.code);
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) buffer = 0.13;
  }
  if (e.code === "KeyR") reset(true);
};
onkeyup = (e) => keys.delete(e.code);
onblur = () => keys.clear();
onpointermove = (e) => {
  if (e.buttons & 1) {
    yaw -= e.movementX * 0.005;
    pitch = T.MathUtils.clamp(pitch + e.movementY * 0.005, -0.08, 1.18);
  }
};
const down = (k) => Number(keys.has(k));
function move(dt) {
  yaw += (down("ArrowLeft") - down("ArrowRight")) * dt * 2.3;
  const crouch = down("ShiftLeft") || down("ShiftRight");
  const a = down("KeyD") - down("KeyA"),
    b = down("KeyS") - down("KeyW"),
    len = hypot(a, b) || 1;
  const dx = (a * cos(yaw) + b * sin(yaw)) / len,
    dz = (b * cos(yaw) - a * sin(yaw)) / len;
  grace = ground ? 0.098 : grace - dt;
  if (buffer > 0 && (grace > 0 || jumps < 2)) {
    const first = grace > 0;
    jumps = first ? 1 : 2;
    buffer = grace = 0;
    ground = false;
    if (first && crouch) {
      long = true;
      v.x = 15.5 * (dx || (!a && !b ? -sin(fox.rotation.y) : 0));
      v.z = 15.5 * (dz || (!a && !b ? -cos(fox.rotation.y) : 0));
      v.y = 9.6;
    } else v.y = first ? 11 : 10.2;
  }
  buffer -= dt;
  const speed = ground && crouch ? 2.55 : 7.45;
  const ax = dx * speed - v.x,
    az = dz * speed - v.z;
  const rate = ground ? (a || b ? 49 : 62) : long ? 8 : a || b ? 26 : 10;
  const t = Math.min(1, (rate * dt) / (hypot(ax, az) || 1));
  v.x += ax * t;
  v.z += az * t;
  p.x += v.x * dt;
  p.z += v.z * dt;
  for (const o of obstacles) {
    if (o.y <= p.y + 0.001) continue;
    const d = dist(p.x, p.z, o),
      r = o.r + 0.28;
    if (d < r && d) {
      p.x += (p.x - o.x) * (r / d - 1);
      p.z += (p.z - o.z) * (r / d - 1);
    }
  }
  v.y -= 30 * dt;
  const y = floor(p.x, p.z, 0.17);
  p.y += v.y * dt;
  ground = p.y <= y && v.y <= 0;
  if (ground) {
    p.y = y;
    v.y = 0;
    jumps = 0;
    long = false;
    if (floor(p.x, p.z, -0.65) === y) safe.copy(p);
  }
  if (p.y < -3.6) reset(false);
  if (a || b)
    fox.rotation.y +=
      Math.atan2(
        sin(Math.atan2(-dx, -dz) - fox.rotation.y),
        cos(Math.atan2(-dx, -dz) - fox.rotation.y),
      ) *
      (1 - Math.exp(-19 * dt));
  const run = hypot(v.x, v.z);
  step += dt * run * 2.25;
  fox.scale.y += ((ground && crouch ? 0.58 : 1) - fox.scale.y) * dt * 20;
  legs.forEach((leg, i) => {
    const swing =
      (ground ? sin(step) * Math.min(run / 7, 1) : 0.8) * (i ? 1 : -1);
    leg.position.z = swing * 0.24;
    leg.position.y = 0.245 + Math.abs(swing) * 0.102;
    arms[i].position.z = -swing * 0.18;
  });
  tail.rotation.y = 0.45 + sin(step * 0.5) * 0.24;
  scarf.rotation.x = 0.28 + sin(step) * 0.12;
  shadow.position.set(p.x, floor(p.x, p.z) + 0.05, p.z);
  target.lerp(p, 1 - Math.exp(-dt * 14));
  for (const g of gems)
    if (
      g.group.visible &&
      dist(p.x, p.z, g) < 1 &&
      Math.abs(p.y + 1 - g.y) < 1.4
    ) {
      g.group.visible = false;
      document.querySelector("#score").textContent =
        ++count === gems.length ? "All found!" : count;
    }
}
let last = performance.now(),
  lag = 0;
function frame(now) {
  lag += Math.min((now - last) / 1000, 0.08);
  last = now;
  while (lag >= 1 / 120) {
    move(1 / 120);
    lag -= 1 / 120;
  }
  rotor.rotation.z = now * 0.00031;
  for (const g of gems) {
    g.group.position.y = g.y + 0.14 * sin(now * 0.003 + g.x);
    g.star.rotation.y = now * 0.002;
    g.group.rotation.y = yaw;
  }
  const aim = target.clone();
  aim.y += 1.55;
  const dir = new T.Vector3(
    sin(yaw) * cos(pitch),
    sin(pitch),
    cos(yaw) * cos(pitch),
  );
  let radius = 7.6;
  for (let r = 0.6; r < radius; r += 0.15) {
    const x = aim.x + r * dir.x,
      z = aim.z + r * dir.z,
      y = aim.y + r * dir.y;
    if (
      floor(x, z, 0.2) > y - 0.2 ||
      walls.some((w) => dist(x, z, w) < w.r + 0.24 && w.y > y)
    ) {
      radius = r - 0.18;
      break;
    }
  }
  camera.position.copy(aim).addScaledVector(dir, radius);
  camera.lookAt(aim);
  sky.position.copy(camera.position);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
