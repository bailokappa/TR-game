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
scene.background = new THREE.Color(0x070b16);
scene.fog = new THREE.FogExp2(0x070b16, 0.00075);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.4, 2400);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
document.body.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
// High Bloom Threshold (1.25) = Neon glows sharply, ZERO white floor flash!
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.3, 0.4, 1.25);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true; orbit.enabled = false;

const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.65); scene.add(hemiLight);
const sunLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
sunLight.position.set(180, 260, 140); sunLight.castShadow = true; sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 20; sunLight.shadow.camera.far = 1100;
const sd = 480; sunLight.shadow.camera.left = -sd; sunLight.shadow.camera.right = sd;
sunLight.shadow.camera.top = sd; sunLight.shadow.camera.bottom = -sd;
scene.add(sunLight);

const tex = createTextures();

// Water + Animated Shallow Water Caustics!
const water = new THREE.Mesh(
  new THREE.PlaneGeometry(2800, 2800),
  new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.12, metalness: 0.15, clearcoat: 0.6, transparent: true, opacity: 0.88 })
);
water.rotation.x = -Math.PI / 2; water.position.y = -2.0; water.receiveShadow = true; scene.add(water);
const causticPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(420, 260),
  new THREE.MeshBasicMaterial({ map: tex.caustics, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending })
);
causticPlane.rotation.x = -Math.PI / 2; causticPlane.position.set(0, -2.1, 840); scene.add(causticPlane);

// Soft Volumetric God Ray Beams (visible in Day & Sunset!)
const godRays = new THREE.Group();
const rayMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
[[-40, 28, -420], [185, 28, -44], [0, 28, 0], [0, 28, 760]].forEach(([rx, ry, rz]) => {
  const beam = new THREE.Mesh(new THREE.ConeGeometry(28, 75, 16, 1, true), rayMat);
  beam.position.set(rx, ry, rz); beam.rotation.z = -0.3; godRays.add(beam);
});
scene.add(godRays);

const rainGeo = new THREE.BufferGeometry();
const rainPos = new Float32Array(2000 * 3);
for (let i = 0; i < 2000; i++) {
  rainPos[i * 3] = (Math.random() - 0.5) * 900; rainPos[i * 3 + 1] = Math.random() * 180; rainPos[i * 3 + 2] = (Math.random() - 0.5) * 1400;
}
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rainMat = new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.7, transparent: true, opacity: 0.65 });
scene.add(new THREE.Points(rainGeo, rainMat));

const walkBoxes = [], walkCyls = [], solidBoxes = [];
const reg = {
  pvpStars: [], ferrisWheel: null, treePositions: [], pvpPortal: null, returnPortal: null,
  addWalkBox: (cx, cz, w, d, topY) => walkBoxes.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, topY }),
  addWalkCyl: (cx, cz, r, topY) => walkCyls.push({ x: cx, z: cz, r, topY }),
  addSolid: (cx, cy, cz, w, h, d) => solidBoxes.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY: cy - h / 2, maxY: cy + h / 2 })
};

buildHubAndSchool(scene, tex, reg);
buildTowns(scene, tex, reg);
buildMarketplace(scene, tex, reg);

const leaves = [];
const leafGeo = new THREE.PlaneGeometry(0.45, 0.25);
const leafMat = new THREE.MeshBasicMaterial({ color: 0xf9a8d4, side: THREE.DoubleSide });
reg.treePositions.forEach(tp => {
  for (let i = 0; i < 12; i++) {
    const lf = new THREE.Mesh(leafGeo, leafMat);
    lf.position.set(tp.x + (Math.random() - 0.5) * 9, tp.y + Math.random() * 4, tp.z + (Math.random() - 0.5) * 9);
    scene.add(lf); leaves.push({ m: lf, bx: tp.x, by: tp.y + 3.5, bz: tp.z, sp: 0.7 + Math.random() * 0.9, ph: Math.random() * 6 });
  }
});

function groundY(x, z, cy) {
  let best = -2.0;
  for (const b of walkBoxes) if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && b.topY <= cy + 2.5 && b.topY > best) best = b.topY;
  for (const c of walkCyls) if (Math.hypot(x - c.x, z - c.z) <= c.r && c.topY <= cy + 2.5 && c.topY > best) best = c.topY;
  if (best === -2.0) {
    for (const b of walkBoxes) if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ && b.topY <= 6.5 && b.topY > best) best = b.topY;
    for (const c of walkCyls) if (Math.hypot(x - c.x, z - c.z) <= c.r && c.topY <= 6.5 && c.topY > best) best = c.topY;
  }
  return best;
}

function hitsSolid(x, y, z) {
  const r = 0.55;
  for (const s of solidBoxes) if (x + r > s.minX && x - r < s.maxX && z + r > s.minZ && z - r < s.maxZ && y + 3.2 > s.minY && y + 0.6 < s.maxY) return true;
  return false;
}

const player = { pos: new THREE.Vector3(0, groundY(0, 0, 100), 0), velY: 0, yaw: Math.PI, pitch: 0.32, dist: 15, grounded: true, jumpsLeft: 2, flip: 0, mode: 'walk', sprint: false, t: 0, gfx: 'high', tpCooldown: 0 };
const avatar = new THREE.Group(), bodyPivot = new THREE.Group();
avatar.add(bodyPivot);
const legL = partBox(bodyPivot, 0.62, 1.4, 0.68, 0x0f172a, -0.35, 0.7, 0, 0.08);
const legR = partBox(bodyPivot, 0.62, 1.4, 0.68, 0x0f172a, 0.35, 0.7, 0, 0.08);
partBox(bodyPivot, 1.45, 1.5, 0.8, 0x1e293b, 0, 2.2, 0, 0.08);
partBox(bodyPivot, 1.58, 1.6, 0.88, 0x0f172a, 0, 2.15, -0.04, 0.08);
const armL = partBox(bodyPivot, 0.55, 1.4, 0.6, 0x0f172a, -1.04, 2.2, 0, 0.08);
const armR = partBox(bodyPivot, 0.55, 1.4, 0.6, 0x0f172a, 1.04, 2.2, 0, 0.08);
partBox(bodyPivot, 1.02, 1.02, 1.02, 0xf3cfb6, 0, 3.55, 0, 0.1);
partBox(bodyPivot, 1.15, 0.42, 1.15, 0xfacc15, 0, 4.08, 0, 0.08);
scene.add(avatar);

// Water Ripples + Layered 3D Volumetric Dust Puffs
const ripples = [], dustPuffs = [];
function spawnRipple(pos, col = 0x7dd3fc) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.6, 1.0, 24), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
  m.rotation.x = -Math.PI / 2; m.position.set(pos.x, pos.y + 0.15, pos.z); scene.add(m); ripples.push({ m, life: 0.6 });
}
function spawnDust(pos) {
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 1), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.55, roughness: 0.9 }));
    p.position.set(pos.x + (Math.random() - 0.5) * 1.5, pos.y + 0.4, pos.z + (Math.random() - 0.5) * 1.5);
    scene.add(p); dustPuffs.push({ m: p, vx: (Math.random() - 0.5) * 3, vz: (Math.random() - 0.5) * 3, life: 0.55 });
  }
}

function doJump() {
  if (player.mode !== 'walk') return;
  if (player.grounded || player.pos.y <= -1.4) {
    player.velY = 18; player.grounded = false; player.jumpsLeft = 1;
    if (player.pos.y <= -1.2) spawnRipple(player.pos);
  } else if (player.jumpsLeft > 0) {
    player.velY = 22; player.jumpsLeft = 0; player.flip = Math.PI * 2;
    spawnRipple(player.pos, 0xfacc15); spawnDust(player.pos);
  }
}

const keys = {}; let joyX = 0, joyY = 0, lookId = null, lx = 0, ly = 0, joyId = null;
window.addEventListener('keydown', e => { keys[e.code] = true; if (e.code === 'KeyV' && !e.repeat) toggleMode(); if (e.code === 'Space' && !e.repeat) doJump(); });
window.addEventListener('keyup', e => { keys[e.code] = false; });
renderer.domElement.addEventListener('pointerdown', e => { if (player.mode === 'walk') { lookId = e.pointerId; lx = e.clientX; ly = e.clientY; } });
window.addEventListener('pointermove', e => { if (player.mode === 'walk' && e.pointerId === lookId) { player.yaw -= (e.clientX - lx) * 0.006; player.pitch = THREE.MathUtils.clamp(player.pitch + (e.clientY - ly) * 0.005, -0.15, 1.25); lx = e.clientX; ly = e.clientY; } });
window.addEventListener('pointerup', e => { if (e.pointerId === lookId) lookId = null; });
renderer.domElement.addEventListener('wheel', e => { if (player.mode === 'walk') player.dist = THREE.MathUtils.clamp(player.dist + e.deltaY * 0.015, 1.5, 48); }, { passive: true });

const jb = document.getElementById('joy-base'), jk = document.getElementById('joy-knob');
jb.addEventListener('pointerdown', e => { e.stopPropagation(); joyId = e.pointerId; moveJoy(e); });
window.addEventListener('pointermove', e => { if (e.pointerId === joyId) moveJoy(e); });
window.addEventListener('pointerup', e => { if (e.pointerId === joyId) { joyId = null; joyX = joyY = 0; jk.style.transform = 'translate(0,0)'; } });
function moveJoy(e) {
  const r = jb.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy);
  const mx = d > 38 ? dx / d * 38 : dx, my = d > 38 ? dy / d * 38 : dy;
  jk.style.transform = `translate(${mx}px,${my}px)`; joyX = mx / 38; joyY = my / 38;
}
document.getElementById('btn-jump').addEventListener('pointerdown', e => { e.stopPropagation(); doJump(); });
const sb = document.getElementById('btn-sprint');
sb.addEventListener('pointerdown', e => { e.stopPropagation(); player.sprint = !player.sprint; sb.classList.toggle('on', player.sprint); });
document.getElementById('toggle-hud-btn').onclick = () => document.getElementById('hud').classList.toggle('hidden');

function toggleMode() {
  const pill = document.getElementById('mode-pill'), tc = document.getElementById('touch-controls');
  if (player.mode === 'walk') {
    player.mode = 'orbit'; orbit.enabled = true; orbit.target.copy(player.pos).add(new THREE.Vector3(0, 3, 0));
    camera.position.set(player.pos.x + 80, player.pos.y + 95, player.pos.z + 105);
    pill.textContent = 'Mode: ORBIT [V]'; pill.style.background = '#38bdf8'; tc.style.display = 'none';
  } else {
    player.mode = 'walk'; orbit.enabled = false;
    pill.textContent = 'Mode: WALK [V]'; pill.style.background = '#22c55e'; tc.style.display = 'block';
  }
}
document.getElementById('mode-pill').onclick = toggleMode;

document.querySelectorAll('[data-gfx]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-gfx]').forEach(x => x.classList.remove('active')); b.classList.add('active');
  player.gfx = b.dataset.gfx;
  renderer.setPixelRatio(player.gfx === 'high' ? Math.min(window.devicePixelRatio, 2) : 1);
  renderer.shadowMap.enabled = player.gfx !== 'low';
  causticPlane.visible = player.gfx !== 'low';
});

document.querySelectorAll('[data-atmo]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-atmo]').forEach(x => x.classList.remove('active')); b.classList.add('active');
  const m = b.dataset.atmo;
  if (m === 'rain') { scene.background.setHex(0x070b16); scene.fog.color.setHex(0x070b16); sunLight.color.setHex(0x7dd3fc); sunLight.intensity = 0.9; hemiLight.intensity = 0.65; bloomPass.strength = 0.3; rainMat.opacity = 0.65; rayMat.opacity = 0.0; }
  else if (m === 'day') { scene.background.setHex(0x87cefa); scene.fog.color.setHex(0x87cefa); sunLight.color.setHex(0xfff7ed); sunLight.intensity = 1.15; hemiLight.intensity = 0.78; bloomPass.strength = 0.16; rainMat.opacity = 0; rayMat.opacity = 0.06; }
  else { scene.background.setHex(0xfb923c); scene.fog.color.setHex(0xfb923c); sunLight.color.setHex(0xfdba74); sunLight.intensity = 1.1; hemiLight.intensity = 0.6; bloomPass.strength = 0.25; rainMat.opacity = 0; rayMat.opacity = 0.09; }
});

document.querySelectorAll('[data-tp]').forEach(b => b.onclick = () => {
  const [x, , z] = b.dataset.tp.split(',').map(Number);
  const sy = groundY(x, z, 100);
  player.pos.set(x, sy, z); player.velY = 0; player.jumpsLeft = 2; player.grounded = true;
  if (player.mode === 'orbit') { orbit.target.set(x, sy + 4, z); camera.position.set(x, sy + 55, z + 68); }
});

function updateBanner(x, z, y) {
  let zn = 'Ocean / Swimming';
  if (y < -0.5) zn = 'Ocean / Swimming';
  else if (Math.abs(x) < 40 && Math.abs(z) < 40) zn = 'Spawn Hub (Tokyo Warriors)';
  else if (x > 110 && z > -75 && z < 75) zn = "Town 1: Shibuya (Mikey's Apt Boss)";
  else if (x < -110 && z > -75 && z < 75) zn = 'Town 2: Roppongi (Izana Boss)';
  else if (x > 105 && z < -150 && z > -260) zn = "Brahman's Underground Fighting Ring (PvP)";
  else if (z < -115 && z > -265) zn = 'Town 3: Yokohama (Red Brick)';
  else if (z <= -315) zn = `Oxford University (${y > 20 ? '2F Clans' : y > 12 ? '1F Projector/Wars' : 'Ground Floor'})`;
  else if (z > 110 && z < 275) zn = 'Marketplace (S.S Motors & Old Japan Shops)';
  else if (z >= 440 && z < 525) zn = 'Playground (Safe Zone)';
  else if (z >= 730) zn = 'Beach (Swim, Boats & Jet Skis)';
  else if (z >= 275 && z < 730) zn = 'Giant Cable Bridge';
  document.getElementById('zone-banner').textContent = 'Location: ' + zn;
}

let last = performance.now(), dustTimer = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  if (player.tpCooldown > 0) player.tpCooldown -= dt;

  if (player.mode === 'walk') {
    let f = (keys['KeyW'] || keys['ArrowUp'] ? 1 : 0) - (keys['KeyS'] || keys['ArrowDown'] ? 1 : 0) - joyY;
    let s = (keys['KeyD'] || keys['ArrowRight'] ? 1 : 0) - (keys['KeyA'] || keys['ArrowLeft'] ? 1 : 0) + joyX;
    const len = Math.hypot(f, s);
    if (len > 0.05) {
      const nf = f / Math.max(len, 1), ns = s / Math.max(len, 1), sp = (player.sprint || keys['ShiftLeft'] || keys['ShiftRight']) ? 48 : 24;
      const mx = (-Math.sin(player.yaw) * nf + Math.cos(player.yaw) * ns) * sp * dt;
      const mz = (-Math.cos(player.yaw) * nf - Math.sin(player.yaw) * ns) * sp * dt;
      if (!hitsSolid(player.pos.x + mx, player.pos.y, player.pos.z)) player.pos.x += mx;
      if (!hitsSolid(player.pos.x, player.pos.y, player.pos.z + mz)) player.pos.z += mz;
      avatar.rotation.y = Math.atan2(mx, mz);
      player.t += dt * sp * 0.45;
      const sw = Math.sin(player.t) * 0.65;
      legL.rotation.x = sw; legR.rotation.x = -sw; armL.rotation.x = -sw * 0.8; armR.rotation.x = sw * 0.8;
      dustTimer += dt;
      if (player.pos.y < -0.8 && dustTimer > 0.25) { spawnRipple(player.pos); dustTimer = 0; }
      else if (player.sprint && player.grounded && dustTimer > 0.28) { spawnDust(player.pos); dustTimer = 0; }
    } else {
      legL.rotation.x *= 0.8; legR.rotation.x *= 0.8; armL.rotation.x *= 0.8; armR.rotation.x *= 0.8;
    }

    player.velY -= 40 * dt; player.pos.y += player.velY * dt;
    const gy = groundY(player.pos.x, player.pos.z, player.pos.y);
    if (player.pos.y <= gy) {
      if (!player.grounded && player.velY < -14) { if (gy < -0.5) spawnRipple(player.pos); else spawnDust(player.pos); }
      player.pos.y = gy; player.velY = 0; player.grounded = true; player.jumpsLeft = 2; player.flip = 0;
    } else player.grounded = false;
    bodyPivot.rotation.x = player.flip > 0 ? (player.flip = Math.max(0, player.flip - dt * 14)) : 0;

    if (player.tpCooldown <= 0) {
      if (reg.pvpPortal && Math.hypot(player.pos.x - reg.pvpPortal.x, player.pos.z - reg.pvpPortal.z) < reg.pvpPortal.r && Math.abs(player.pos.y - 6) < 2) {
        player.pos.copy(reg.pvpPortal.target); player.velY = 0; player.jumpsLeft = 2; player.tpCooldown = 2.0;
      } else if (reg.returnPortal && Math.hypot(player.pos.x - reg.returnPortal.x, player.pos.z - reg.returnPortal.z) < reg.returnPortal.r && Math.abs(player.pos.y) < 2) {
        player.pos.copy(reg.returnPortal.target); player.velY = 0; player.jumpsLeft = 2; player.tpCooldown = 2.0;
      }
    }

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

  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i]; r.life -= dt; r.m.scale.addScalar(dt * 6); r.m.material.opacity = Math.max(0, r.life * 1.4);
    if (r.life <= 0) { scene.remove(r.m); ripples.splice(i, 1); }
  }
  for (let i = dustPuffs.length - 1; i >= 0; i--) {
    const d = dustPuffs[i]; d.life -= dt; d.m.position.x += d.vx * dt; d.m.position.z += d.vz * dt; d.m.position.y += dt * 1.2;
    d.m.scale.addScalar(dt * 1.5); d.m.material.opacity = Math.max(0, d.life);
    if (d.life <= 0) { scene.remove(d.m); dustPuffs.splice(i, 1); }
  }
  reg.pvpStars.forEach((st, i) => { st.mesh.position.y += 0.05; st.mesh.rotation.y += 0.06; if (st.mesh.position.y > st.baseY + 6.5) st.mesh.position.y = st.baseY + (i % 2); });
  if (reg.ferrisWheel) reg.ferrisWheel.rotation.z += 0.004;
  tex.caustics.offset.x += dt * 0.05; tex.caustics.offset.y += dt * 0.03;
  leaves.forEach(lf => {
    lf.m.position.y -= lf.sp * dt * 1.4; lf.m.position.x += Math.sin(now * 0.001 + lf.ph) * dt * 0.9;
    lf.m.rotation.x += dt * 1.5; lf.m.rotation.z += dt * 1.2;
    if (lf.m.position.y < 6.1) { lf.m.position.y = lf.by + 2.5; lf.m.position.x = lf.bx + (Math.random() - 0.5) * 9; }
  });
  if (rainMat.opacity > 0) {
    const arr = rainGeo.attributes.position.array;
    for (let i = 1; i < arr.length; i += 3) { arr[i] -= 1.8; if (arr[i] < 0) arr[i] = 180; }
    rainGeo.attributes.position.needsUpdate = true;
  }
  if (player.gfx === 'high') composer.render(); else renderer.render(scene, camera);
}
requestAnimationFrame(animate);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  bloomPass.setSize(window.innerWidth, window.innerHeight);
});