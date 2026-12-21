import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createTextures } from './textures.js';
import { partBox } from './props.js';
import { buildHubAndSchool } from './hubAndSchool.js';
import { buildTowns } from './towns.js';
import { buildMarketplace } from './marketplace.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x93c5fd);
scene.fog = new THREE.FogExp2(0x93c5fd, 0.0011);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.4, 1800);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

// Real PBR Sky/Room Reflections across glass, water & chrome
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.34, 0.5, 0.86);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true; orbit.enabled = false;

const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 0.85); scene.add(hemiLight);
const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
sunLight.position.set(140, 220, 120); sunLight.castShadow = true; sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 20; sunLight.shadow.camera.far = 750;
const sd = 340; sunLight.shadow.camera.left = -sd; sunLight.shadow.camera.right = sd;
sunLight.shadow.camera.top = sd; sunLight.shadow.camera.bottom = -sd;
scene.add(sunLight);

const water = new THREE.Mesh(
  new THREE.PlaneGeometry(1800, 1800),
  new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.06, metalness: 0.18, clearcoat: 1.0 })
);
water.rotation.x = -Math.PI / 2; water.position.y = -1.6; water.receiveShadow = true; scene.add(water);

const rainGeo = new THREE.BufferGeometry();
const rainPos = new Float32Array(1600 * 3);
for (let i = 0; i < 1600; i++) {
  rainPos[i * 3] = (Math.random() - 0.5) * 560; rainPos[i * 3 + 1] = Math.random() * 140; rainPos[i * 3 + 2] = (Math.random() - 0.5) * 660;
}
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rainMat = new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.65, transparent: true, opacity: 0 });
scene.add(new THREE.Points(rainGeo, rainMat));

// Build World Modules
const walkBoxes = [], walkCyls = [], solidBoxes = [];
const reg = {
  pvpStars: [], ferrisWheel: null,
  addWalkBox: (cx, cz, w, d, topY) => walkBoxes.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, topY }),
  addWalkCyl: (cx, cz, r, topY) => walkCyls.push({ x: cx, z: cz, r, topY }),
  addSolid: (cx, cy, cz, w, h, d) => solidBoxes.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: cy - h / 2, maxY: cy + h / 2 })
};
const tex = createTextures();
buildHubAndSchool(scene, tex, reg);
buildTowns(scene, tex, reg);
buildMarketplace(scene, tex, reg);

// Player Avatar & Physics
const player = { pos: new THREE.Vector3(0, 1.0, 0), velY: 0, yaw: Math.PI, pitch: 0.32, dist: 14, grounded: true, mode: 'walk', sprint: false, t: 0, ultra: true };
const avatar = new THREE.Group();
const legL = partBox(avatar, 0.62, 1.4, 0.68, 0x0f172a, -0.35, 0.7, 0, 0.08);
const legR = partBox(avatar, 0.62, 1.4, 0.68, 0x0f172a, 0.35, 0.7, 0, 0.08);
partBox(avatar, 1.45, 1.5, 0.8, 0x1e293b, 0, 2.2, 0, 0.08);
partBox(avatar, 1.58, 1.6, 0.88, 0x0f172a, 0, 2.15, -0.04, 0.08);
const armL = partBox(avatar, 0.55, 1.4, 0.6, 0x0f172a, -1.04, 2.2, 0, 0.08);
const armR = partBox(avatar, 0.55, 1.4, 0.6, 0x0f172a, 1.04, 2.2, 0, 0.08);
partBox(avatar, 1.02, 1.02, 1.02, 0xf3cfb6, 0, 3.55, 0, 0.1);
partBox(avatar, 1.15, 0.42, 1.15, 0xfacc15, 0, 4.08, 0, 0.08);
scene.add(avatar);

// Controls
const keys = {}; let joyX = 0, joyY = 0, lookId = null, lx = 0, ly = 0, joyId = null;
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'KeyV') toggleMode();
  if (e.code === 'Space' && player.grounded && player.mode === 'walk') { player.velY = 16; player.grounded = false; }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
renderer.domElement.addEventListener('pointerdown', e => { if (player.mode === 'walk') { lookId = e.pointerId; lx = e.clientX; ly = e.clientY; } });
window.addEventListener('pointermove', e => {
  if (player.mode === 'walk' && e.pointerId === lookId) {
    player.yaw -= (e.clientX - lx) * 0.006;
    player.pitch = THREE.MathUtils.clamp(player.pitch + (e.clientY - ly) * 0.005, -0.15, 1.25);
    lx = e.clientX; ly = e.clientY;
  }
});
window.addEventListener('pointerup', e => { if (e.pointerId === lookId) lookId = null; });
renderer.domElement.addEventListener('wheel', e => { if (player.mode === 'walk') player.dist = THREE.MathUtils.clamp(player.dist + e.deltaY * 0.015, 1.5, 42); }, { passive: true });

const jb = document.getElementById('joy-base'), jk = document.getElementById('joy-knob');
jb.addEventListener('pointerdown', e => { e.stopPropagation(); joyId = e.pointerId; moveJoy(e); });
window.addEventListener('pointermove', e => { if (e.pointerId === joyId) moveJoy(e); });
window.addEventListener('pointerup', e => { if (e.pointerId === joyId) { joyId = null; joyX = joyY = 0; jk.style.transform = 'translate(0,0)'; } });
function moveJoy(e) {
  const r = jb.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy);
  const mx = d > 38 ? dx / d * 38 : dx, my = d > 38 ? dy / d * 38 : dy;
  jk.style.transform = `translate(${mx}px,${my}px)`; joyX = mx / 38; joyY = my / 38;
}
document.getElementById('btn-jump').addEventListener('pointerdown', e => { e.stopPropagation(); if (player.grounded && player.mode === 'walk') { player.velY = 16; player.grounded = false; } });
const sb = document.getElementById('btn-sprint');
sb.addEventListener('pointerdown', e => { e.stopPropagation(); player.sprint = !player.sprint; sb.classList.toggle('on', player.sprint); });

// UI Handlers
document.getElementById('toggle-hud-btn').onclick = () => document.getElementById('hud').classList.toggle('hidden');
function toggleMode() {
  const pill = document.getElementById('mode-pill'), tc = document.getElementById('touch-controls');
  if (player.mode === 'walk') {
    player.mode = 'orbit'; orbit.enabled = true; orbit.target.copy(player.pos).add(new THREE.Vector3(0, 3, 0));
    camera.position.set(player.pos.x + 60, player.pos.y + 75, player.pos.z + 80);
    pill.textContent = 'Mode: ORBIT [V]'; pill.style.background = '#38bdf8'; tc.style.display = 'none';
  } else {
    player.mode = 'walk'; orbit.enabled = false;
    pill.textContent = 'Mode: WALK [V]'; pill.style.background = '#22c55e'; tc.style.display = 'block';
  }
}
document.getElementById('mode-pill').onclick = toggleMode;

document.querySelectorAll('[data-gfx]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-gfx]').forEach(x => x.classList.remove('active')); b.classList.add('active');
  player.ultra = b.dataset.gfx === 'ultra';
  renderer.setPixelRatio(player.ultra ? Math.min(window.devicePixelRatio, 2) : 1);
  renderer.shadowMap.enabled = player.ultra;
});

document.querySelectorAll('[data-atmo]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-atmo]').forEach(x => x.classList.remove('active')); b.classList.add('active');
  const m = b.dataset.atmo;
  if (m === 'day') { scene.background.setHex(0x93c5fd); scene.fog.color.setHex(0x93c5fd); sunLight.color.setHex(0xfffbeb); sunLight.intensity = 1.35; hemiLight.intensity = 0.85; bloomPass.strength = 0.34; rainMat.opacity = 0; }
  else if (m === 'sunset') { scene.background.setHex(0xfb923c); scene.fog.color.setHex(0xfb923c); sunLight.color.setHex(0xfdba74); sunLight.intensity = 1.2; hemiLight.intensity = 0.6; bloomPass.strength = 0.55; rainMat.opacity = 0; }
  else { scene.background.setHex(0x070b14); scene.fog.color.setHex(0x070b14); sunLight.color.setHex(0x60a5fa); sunLight.intensity = 0.45; hemiLight.intensity = 0.35; bloomPass.strength = 0.85; rainMat.opacity = 0.65; }
});

document.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => {
  const [x, y, z] = b.dataset.tp.split(',').map(Number);
  player.pos.set(x, y, z); player.velY = 0;
  if (player.mode === 'orbit') { orbit.target.set(x, y + 4, z); camera.position.set(x, y + 45, z + 55); }
});

function groundY(x, z, cy) {
  let best = -1.6;
  for (const b of walkBoxes) if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && b.topY <= cy + 1.6 && b.topY > best) best = b.topY;
  for (const c of walkCyls) if (Math.hypot(x - c.x, z - c.z) <= c.r && c.topY <= cy + 1.6 && c.topY > best) best = c.topY;
  return best;
}
function hitsSolid(x, y, z) {
  const r = 0.7;
  for (const s of solidBoxes) if (x + r > s.minX && x - r < s.maxX && z + r > s.minZ && z - r < s.maxZ && y + 3.5 > s.minY && y + 0.5 < s.maxY) return true;
  return false;
}
function updateBanner(x, z, y) {
  let zn = 'Ocean / Swimming';
  if (y < -0.5) zn = 'Ocean / Swimming';
  else if (Math.abs(x) < 32 && Math.abs(z) < 32) zn = 'Spawn Hub';
  else if (x > 82) zn = 'Town 1: Shibuya (Musashi Shrine)';
  else if (x < -82 && z < 65) zn = 'Town 2: Roppongi (Valhalla Yard)';
  else if (z < -85 && z > -180) zn = 'Town 3: Yokohama (Red Brick)';
  else if (z <= -180) zn = 'School (Oxford × Japan)';
  else if (x < -72 && z > 80) zn = 'Boss Island: Izana Kurokawa';
  else if (x > 72 && z > 80) zn = "Boss Island: Mikey's Apartment";
  else if (z > 75 && z < 190) zn = 'Marketplace';
  else if (z >= 190 && z < 264) zn = 'Playground (Safe Zone)';
  else if (z >= 264) zn = 'Beach (Swim, Boats & Jet Skis)';
  document.getElementById('zone-banner').textContent = 'Location: ' + zn;
}

let last = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - last) / 1000, 0.05); last = now;

  if (player.mode === 'walk') {
    let f = (keys['KeyW'] || keys['ArrowUp'] ? 1 : 0) - (keys['KeyS'] || keys['ArrowDown'] ? 1 : 0) - joyY;
    let s = (keys['KeyD'] || keys['ArrowRight'] ? 1 : 0) - (keys['KeyA'] || keys['ArrowLeft'] ? 1 : 0) + joyX;
    const len = Math.hypot(f, s);
    if (len > 0.05) {
      const nf = f / Math.max(len, 1), ns = s / Math.max(len, 1), spd = (player.sprint || keys['ShiftLeft'] || keys['ShiftRight']) ? 34 : 18;
      const mx = (-Math.sin(player.yaw) * nf + Math.cos(player.yaw) * ns) * spd * dt;
      const mz = (-Math.cos(player.yaw) * nf - Math.sin(player.yaw) * ns) * spd * dt;
      if (!hitsSolid(player.pos.x + mx, player.pos.y, player.pos.z)) player.pos.x += mx;
      if (!hitsSolid(player.pos.x, player.pos.y, player.pos.z + mz)) player.pos.z += mz;
      avatar.rotation.y = Math.atan2(mx, mz);
      player.t += dt * spd * 0.6;
      const sw = Math.sin(player.t) * 0.65;
      legL.rotation.x = sw; legR.rotation.x = -sw; armL.rotation.x = -sw * 0.8; armR.rotation.x = sw * 0.8;
    } else {
      legL.rotation.x *= 0.8; legR.rotation.x *= 0.8; armL.rotation.x *= 0.8; armR.rotation.x *= 0.8;
    }
    player.velY -= 38 * dt; player.pos.y += player.velY * dt;
    const gy = groundY(player.pos.x, player.pos.z, player.pos.y);
    if (player.pos.y <= gy) { player.pos.y = gy; player.velY = 0; player.grounded = true; } else player.grounded = false;
    avatar.position.copy(player.pos); avatar.visible = player.dist > 2.2;
    camera.position.set(
      player.pos.x + Math.sin(player.yaw) * Math.cos(player.pitch) * player.dist,
      Math.max(player.pos.y + 3.2 + Math.sin(player.pitch) * player.dist, 0.5),
      player.pos.z + Math.cos(player.yaw) * Math.cos(player.pitch) * player.dist
    );
    camera.lookAt(player.pos.x, player.pos.y + 3.0, player.pos.z);
    updateBanner(player.pos.x, player.pos.z, player.pos.y);
  } else {
    avatar.visible = true; orbit.update();
  }

  reg.pvpStars.forEach((st, i) => { st.position.y += 0.05; st.rotation.y += 0.06; if (st.position.y > 7.5) st.position.y = 1.2 + (i % 2); });
  if (reg.ferrisWheel) reg.ferrisWheel.rotation.z += 0.004;
  if (rainMat.opacity > 0) {
    const arr = rainGeo.attributes.position.array;
    for (let i = 1; i < arr.length; i += 3) { arr[i] -= 1.8; if (arr[i] < 0) arr[i] = 140; }
    rainGeo.attributes.position.needsUpdate = true;
  }
  if (player.ultra) composer.render(); else renderer.render(scene, camera);
}
requestAnimationFrame(animate);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  bloomPass.setSize(window.innerWidth, window.innerHeight);
});