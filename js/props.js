import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function partBox(parent, w, h, d, colorOrMat, x, y, z, r = 0.12, emissive = 0, eInt = 0) {
  const geo = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.25, h * 0.25, d * 0.25));
  const mat = colorOrMat.isMaterial ? colorOrMat : new THREE.MeshStandardMaterial({ color: colorOrMat, roughness: 0.45, metalness: 0.1, emissive, emissiveIntensity: eInt });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function partCyl(parent, rt, rb, h, color, x, y, z, seg = 14, emissive = 0, eInt = 0) {
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(rt, rb, h, seg),
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.2, emissive, emissiveIntensity: eInt })
  );
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function makeLabel(scene, text, x, y, z, bg = '#0f172a', fg = '#facc15', scale = 14) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(4, 4, 504, 104, 18); ctx.fill();
  ctx.strokeStyle = fg; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = fg; ctx.font = 'bold 30px Segoe UI, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 256, 56);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
  s.position.set(x, y, z); s.scale.set(scale, scale * 0.22, 1); scene.add(s);
}

// Stylized R6/R15 Roblox NPC
export function makeNPC(scene, x, y, z, { shirt, pants, hair, coat = null, hat = null, tag = '', rotY = 0 }) {
  const g = new THREE.Group();
  partBox(g, 0.65, 1.45, 0.72, pants, -0.36, 0.75, 0, 0.08);
  partBox(g, 0.65, 1.45, 0.72, pants, 0.36, 0.75, 0, 0.08);
  partBox(g, 1.45, 1.55, 0.8, shirt, 0, 2.28, 0, 0.08);
  if (coat !== null) partBox(g, 1.62, 1.75, 0.92, coat, 0, 2.15, -0.05, 0.08);
  partBox(g, 0.58, 1.45, 0.65, coat ?? shirt, -1.06, 2.25, 0, 0.08);
  partBox(g, 0.58, 1.45, 0.65, coat ?? shirt, 1.06, 2.25, 0, 0.08);
  partBox(g, 1.05, 1.05, 1.05, 0xf3cfb6, 0, 3.62, 0, 0.1);
  partBox(g, 1.18, 0.45, 1.18, hair, 0, 4.15, -0.04, 0.08);
  partBox(g, 1.18, 0.95, 0.35, hair, 0, 3.72, -0.45, 0.08);
  if (hat === 'cowboy') {
    partCyl(g, 1.25, 1.25, 0.12, 0x78350f, 0, 4.25, 0, 18);
    partCyl(g, 0.65, 0.75, 0.65, 0x92400e, 0, 4.6, 0, 14);
  } else if (hat === 'hood') {
    partBox(g, 1.28, 1.22, 1.25, shirt, 0, 3.68, -0.1, 0.1);
  }
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
  if (tag) makeLabel(scene, tag, x, y + 5.4, z, '#0f172a', '#ffffff', 9.5);
}

// 18-Part Sculpted Tokyo Revengers Motorcycle / Scooter
export function makeMotorcycle(scene, x, y, z, tankColor, rotY = 0, isScooter = false) {
  const g = new THREE.Group();
  const chrome = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });

  [-1.35, 1.35].forEach(wz => {
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.18, 10, 20), tireMat);
    tire.rotation.y = Math.PI / 2; tire.position.set(0, 0.65, wz); tire.castShadow = true; g.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 12), chrome);
    rim.rotation.z = Math.PI / 2; rim.position.set(0, 0.65, wz); g.add(rim);
    partCyl(g, 0.08, 0.08, 0.35, 0x94a3b8, 0, 0.65, wz, 8).rotation.z = Math.PI / 2;
  });
  // Frame, Engine, Twin Exhausts
  partBox(g, 0.55, 0.7, 1.5, 0x1e293b, 0, 0.95, 0, 0.1);
  partBox(g, 0.72, 0.65, 0.85, chrome, 0, 0.95, 0.1, 0.1);
  [-0.36, 0.36].forEach(ex => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.8, 10), chrome);
    pipe.rotation.x = Math.PI / 2; pipe.position.set(ex, 0.55, -0.5); g.add(pipe);
  });
  // Front Forks, Handlebars, Mirrors, Headlight
  [-0.22, 0.22].forEach(fx => {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.45, 8), chrome);
    fork.rotation.x = -0.35; fork.position.set(fx, 1.35, 1.05); g.add(fork);
    partBox(g, 0.15, 0.12, 0.05, 0x0f172a, fx * 2.1, 2.25, 0.78, 0.02); // Mirrors
  });
  partBox(g, 1.15, 0.09, 0.09, chrome, 0, 1.98, 0.82, 0.03); // Handlebar
  partBox(g, 0.22, 0.11, 0.11, 0x0f172a, -0.55, 1.98, 0.82, 0.03); // Grip L
  partBox(g, 0.22, 0.11, 0.11, 0x0f172a, 0.55, 1.98, 0.82, 0.03);  // Grip R
  partCyl(g, 0.24, 0.22, 0.25, 0xfef08a, 0, 1.62, 1.25, 12, 0xfef08a, 2.2).rotation.x = Math.PI / 2; // Headlight
  // Tank / Scooter Shield & Sculpted Seat
  if (isScooter) {
    partBox(g, 0.7, 1.1, 0.45, tankColor, 0, 1.25, 0.95, 0.15);
    partBox(g, 0.65, 0.2, 1.0, tankColor, 0, 0.58, 0.1, 0.08);
    partBox(g, 0.72, 0.35, 1.3, 0x1e293b, 0, 1.32, -0.55, 0.15);
  } else {
    partBox(g, 0.82, 0.55, 1.15, tankColor, 0, 1.56, 0.35, 0.22);
    partBox(g, 0.68, 0.32, 1.25, 0x0f172a, 0, 1.34, -0.65, 0.14);
  }
  partBox(g, 0.22, 0.18, 0.14, 0xef4444, 0, 1.35, -1.45, 0.04, 0xef4444, 1.8); // Taillight
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

// 19-Part Sculpted Horse with Saddle & Mane
export function makeHorse(scene, x, y, z, coatCol, rotY = 0) {
  const g = new THREE.Group();
  const maneCol = 0x1e1b18;
  partBox(g, 1.25, 1.35, 2.7, coatCol, 0, 2.05, 0, 0.4); // Barrel
  partBox(g, 1.18, 1.25, 1.0, coatCol, 0, 2.15, 1.0, 0.35); // Chest
  // 4 Jointed Legs + Hooves
  [[-0.45, 0.95], [0.45, 0.95], [-0.45, -1.0], [0.45, -1.0]].forEach(([lx, lz]) => {
    partBox(g, 0.34, 1.0, 0.36, coatCol, lx, 1.25, lz, 0.1);
    partBox(g, 0.26, 0.75, 0.28, coatCol, lx, 0.55, lz, 0.08);
    partBox(g, 0.32, 0.22, 0.34, 0x0f172a, lx, 0.12, lz, 0.05);
  });
  // Angled Neck, Head, Snout, Ears, Mane, Tail
  const neck = partBox(g, 0.72, 1.45, 0.88, coatCol, 0, 2.95, 1.45, 0.2); neck.rotation.x = 0.45;
  const head = partBox(g, 0.62, 0.65, 1.35, coatCol, 0, 3.55, 2.05, 0.18); head.rotation.x = 0.38;
  partBox(g, 0.45, 0.42, 0.55, 0x451a03, 0, 3.32, 2.55, 0.15); // Muzzle
  partBox(g, 0.14, 0.38, 0.18, coatCol, -0.2, 4.02, 1.72, 0.04); // Ear L
  partBox(g, 0.14, 0.38, 0.18, coatCol, 0.2, 4.02, 1.72, 0.04);  // Ear R
  partBox(g, 0.22, 1.25, 0.35, maneCol, 0, 3.15, 1.22, 0.08).rotation.x = 0.45; // Mane
  partBox(g, 0.28, 1.45, 0.28, maneCol, 0, 1.85, -1.55, 0.1).rotation.x = -0.35; // Tail
  // Leather Saddle + Blanket
  partBox(g, 1.36, 0.22, 1.15, 0xb91c1c, 0, 2.75, -0.05, 0.06);
  partBox(g, 1.25, 0.28, 0.95, 0x78350f, 0, 2.86, -0.05, 0.1);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

// 16-Part Sculpted Speedboat
export function makeBoat(scene, x, y, z, hullCol, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 4.8, 1.4, 9.5, hullCol, 0, 0.8, 0, 0.45);
  partBox(g, 3.8, 1.1, 3.2, hullCol, 0, 0.85, 5.2, 0.5).rotation.y = Math.PI / 4; // Pointed Bow
  partBox(g, 5.1, 0.25, 9.8, 0x0f172a, 0, 1.5, 0, 0.08); // Trim rail
  partBox(g, 4.0, 0.4, 6.2, 0xe2e8f0, 0, 1.15, -0.8, 0.1); // Deck
  const glass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.0, 0.2), new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.05, transparent: true, opacity: 0.65 }));
  glass.position.set(0, 2.05, 1.6); glass.rotation.x = -0.5; g.add(glass);
  partBox(g, 1.2, 0.9, 0.9, 0xffffff, -1.0, 1.8, -0.2, 0.15); // Seat L
  partBox(g, 1.2, 0.9, 0.9, 0xffffff, 1.0, 1.8, -0.2, 0.15);  // Seat R
  partBox(g, 3.6, 0.9, 1.1, 0xf8fafc, 0, 1.8, -3.5, 0.15); // Rear bench
  partBox(g, 0.9, 1.5, 1.1, 0x1e293b, 0, 1.5, -5.2, 0.15); // Outboard motor
  partCyl(g, 0.12, 0.12, 0.5, 0xe2e8f0, 0, 2.2, 3.6, 8);
  partBox(g, 0.25, 0.25, 0.25, 0x22c55e, 1.8, 1.8, 2.5, 0.05, 0x22c55e, 2); // Nav light
  partBox(g, 0.25, 0.25, 0.25, 0xef4444, -1.8, 1.8, 2.5, 0.05, 0xef4444, 2);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

// 15-Part Sculpted Jet Ski
export function makeJetSki(scene, x, y, z, col, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 2.1, 0.85, 4.4, 0xf8fafc, 0, 0.5, 0, 0.35);
  partBox(g, 1.7, 0.7, 2.2, col, 0, 0.9, 0.9, 0.3);
  partBox(g, 1.1, 0.55, 2.0, 0x0f172a, 0, 1.15, -0.6, 0.2); // Seat
  partBox(g, 0.35, 0.75, 0.35, 0x1e293b, 0, 1.35, 0.95, 0.08).rotation.x = -0.3;
  partBox(g, 1.35, 0.12, 0.12, 0x0f172a, 0, 1.7, 0.85, 0.04); // Bars
  [-1.05, 1.05].forEach(sx => partBox(g, 0.25, 0.35, 3.4, col, sx, 0.55, 0, 0.1));
  partCyl(g, 0.22, 0.22, 0.5, 0x334155, 0, 0.45, -2.3, 10).rotation.x = Math.PI / 2;
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

// 16-Part Layered Cherry Blossom Tree
export function makeCherryTree(scene, x, y, z, s = 1) {
  const g = new THREE.Group();
  partCyl(g, 0.42 * s, 0.68 * s, 3.2 * s, 0x5c3a21, 0, 1.6 * s, 0, 10);
  partCyl(g, 0.32 * s, 0.44 * s, 2.2 * s, 0x5c3a21, 0.2 * s, 3.6 * s, 0, 8).rotation.z = -0.15;
  [[-0.9, 4.1, 0.4, 0.4], [0.9, 4.3, -0.4, -0.45]].forEach(([bx, by, bz, rz]) => {
    const br = partCyl(g, 0.16 * s, 0.28 * s, 2.4 * s, 0x5c3a21, bx * s, by * s, bz * s, 7);
    br.rotation.z = rz;
  });
  const cols = [0xf9a8d4, 0xfbcfe8, 0xf472b6];
  [[0, 5.6, 0, 2.5], [-1.7, 4.9, 0.8, 1.9], [1.7, 5.0, -0.8, 2.0], [0.6, 5.3, 1.5, 1.8], [-0.7, 5.2, -1.5, 1.8]].forEach(([ox, oy, oz, r], i) => {
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r * s, 1), new THREE.MeshStandardMaterial({ color: cols[i % 3], roughness: 0.78 }));
    puff.position.set(ox * s, oy * s, oz * s); puff.castShadow = true; g.add(puff);
  });
  g.position.set(x, y, z); scene.add(g);
}

// 16-Part Curved Palm Tree
export function makePalmTree(scene, x, y, z, s = 1) {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const seg = partCyl(g, (0.45 - i * 0.04) * s, (0.5 - i * 0.04) * s, 1.8 * s, 0x784824, i * 0.25 * s, (0.9 + i * 1.65) * s, 0, 8);
    seg.rotation.z = -0.06 * i;
  }
  const topX = 1.25 * s, topY = 10.2 * s;
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const frond = partBox(g, 0.95 * s, 0.14 * s, 4.4 * s, a % 2 ? 0x16a34a : 0x22c55e, topX + Math.sin(ang) * 2.0 * s, topY - 0.2 * s, Math.cos(ang) * 2.0 * s, 0.05);
    frond.rotation.y = ang; frond.rotation.x = 0.25;
  }
  partBox(g, 0.55 * s, 0.55 * s, 0.55 * s, 0x5c3a21, topX + 0.4 * s, topY - 0.5 * s, 0, 0.2);
  partBox(g, 0.55 * s, 0.55 * s, 0.55 * s, 0x5c3a21, topX - 0.3 * s, topY - 0.5 * s, 0.4 * s, 0.2);
  g.position.set(x, y, z); scene.add(g);
}

// Street Props & Ultra-Detailed Exterior Architecture
export function makeStreetLamp(scene, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  partCyl(g, 0.16, 0.24, 6.8, 0x1e293b, 0, 3.4, 0, 8);
  partBox(g, 1.3, 0.22, 0.38, 0x1e293b, 0.55, 6.7, 0, 0.05);
  partBox(g, 0.75, 0.18, 0.32, 0xfef08a, 0.8, 6.55, 0, 0.04, 0xfef08a, 2.4);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeVending(scene, x, y, z, col = 0xdc2626, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 1.8, 3.3, 1.3, col, 0, 1.65, 0, 0.1);
  partBox(g, 1.35, 1.65, 0.12, 0xe0f2fe, 0, 2.1, 0.62, 0.04, 0x7dd3fc, 1.8);
  partBox(g, 1.2, 0.45, 0.15, 0x0f172a, 0, 0.65, 0.6, 0.04);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeToroLantern(scene, x, y, z) {
  const g = new THREE.Group();
  partBox(g, 1.4, 0.5, 1.4, 0x94a3b8, 0, 0.25, 0, 0.05);
  partCyl(g, 0.32, 0.4, 1.6, 0x94a3b8, 0, 1.3, 0, 8);
  partBox(g, 1.0, 0.8, 1.0, 0xfef08a, 0, 2.4, 0, 0.08, 0xf59e0b, 2.2);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.85, 4), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  cap.position.set(0, 3.2, 0); cap.rotation.y = Math.PI / 4; g.add(cap);
  g.position.set(x, y, z); scene.add(g);
}

export function makeBench(scene, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 4.6, 0.2, 1.4, 0x78350f, 0, 0.85, 0, 0.05);
  partBox(g, 4.6, 0.85, 0.2, 0x78350f, 0, 1.45, -0.62, 0.05);
  [-1.9, 1.9].forEach(lx => {
    partBox(g, 0.22, 0.85, 1.25, 0x1e293b, lx, 0.42, 0, 0.04);
    partBox(g, 0.22, 0.35, 1.25, 0x1e293b, lx, 1.15, 0, 0.04);
  });
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

// Detailed Samurai Tower (Ishigaki sloped stone base + 4 tiers + lattice + upturned roofs)
export function makeSamuraiTower(scene, tex, x, z, reg) {
  const g = new THREE.Group();
  // Sloped stone base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 14.8, 5.2, 4), tex.stoneMat);
  base.position.set(0, 3.4, 0); base.rotation.y = Math.PI / 4; base.castShadow = true; base.receiveShadow = true; g.add(base);
  reg.addSolid(x, 6, z, 19, 12, 19);

  const tiers = [
    { w: 14.8, h: 4.6, y: 8.2, rw: 18.6, ry: 11.2, rc: tex.roofMat },
    { w: 11.8, h: 4.2, y: 13.0, rw: 15.2, ry: 15.8, rc: tex.roofMat },
    { w: 8.8,  h: 3.8, y: 17.4, rw: 12.0, ry: 19.8, rc: new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.5 }) },
    { w: 6.0,  h: 3.2, y: 21.4, rw: 9.2,  ry: 23.6, rc: tex.roofMat }
  ];
  tiers.forEach(t => {
    partBox(g, t.w, t.h, t.w, 0xf8fafc, 0, t.y, 0, 0.1);
    partBox(g, t.w + 0.35, 0.4, t.w + 0.35, 0x451a03, 0, t.y + t.h * 0.42, 0, 0.04); // Timber eave trim
    // Lattice windows (Renji-mado)
    partBox(g, t.w * 0.52, t.h * 0.42, t.w + 0.15, 0x29180c, 0, t.y, 0, 0.04);
    partBox(g, t.w + 0.15, t.h * 0.42, t.w * 0.52, 0x29180c, 0, t.y, 0, 0.04);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(t.rw * 0.72, 2.5, 4), t.rc);
    roof.position.set(0, t.ry, 0); roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
  });
  partBox(g, 0.85, 1.5, 0.85, 0xfacc15, 0, 25.4, 0, 0.1, 0xf59e0b, 1.4); // Gold Shachihoko
  g.position.set(x, 0, z); scene.add(g);
  makeLabel(scene, 'Samurai Tower', x, 28, z, '#7f1d1d', '#fef08a', 11.5);
}

// Detailed Town Skyscraper (Framed windows, balconies, AC units, vertical neon kanji sign)
export function makeSkyscraper(scene, tex, x, z, w, h, d, bodyCol, signText, neonCol, reg) {
  const g = new THREE.Group();
  partBox(g, w, h, d, bodyCol, 0, h / 2 + 0.8, 0, 0.15);
  reg.addSolid(x, h / 2 + 0.8, z, w, h, d);
  // Roof parapet & AC units
  partBox(g, w + 0.6, 0.7, d + 0.6, 0x1e293b, 0, h + 1.0, 0, 0.06);
  partBox(g, 2.2, 1.4, 1.8, 0x94a3b8, -w * 0.22, h + 1.8, 0, 0.08);
  partBox(g, 1.8, 1.8, 1.8, 0x64748b, w * 0.25, h + 2.0, 0, 0.15);
  // Multi-floor lit recessed windows + frames + balconies
  const floors = Math.floor(h / 3.4);
  for (let f = 1; f < floors; f++) {
    const fy = 2.4 + f * 3.2;
    partBox(g, w * 0.82, 1.45, d + 0.18, 0x0f172a, 0, fy, 0, 0.04); // Frame
    partBox(g, w * 0.74, 1.15, d + 0.24, f % 2 ? 0xfef08a : 0x38bdf8, 0, fy, 0, 0.03, f % 2 ? 0xf59e0b : 0x0284c7, 0.9);
    if (f % 2 === 0) partBox(g, w * 0.5, 0.35, 1.2, 0x334155, 0, fy - 0.9, d / 2 + 0.6, 0.04);
  }
  // Vertical Japanese Neon Sign
  if (signText) {
    const sm = new THREE.MeshBasicMaterial({ map: tex.signTex(signText, '#090d16', neonCol) });
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.8, 5.2, 0.4), sm);
    s.position.set(w / 2 + 0.5, h * 0.65, d * 0.3); g.add(s);
  }
  g.position.set(x, 0, z); scene.add(g);
}

// Detailed Small Tokyo Revengers House (Tiled Roof, Awning, Door, Framed Window, AC Box)
export function makeDetailedHouse(scene, tex, x, z, wallCol, rotY, reg) {
  const g = new THREE.Group();
  partBox(g, 7.6, 5.0, 6.6, wallCol, 0, 3.3, 0, 0.12);
  reg.addSolid(x, 3.3, z, 7.6, 5.0, 6.6);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.1, 7.5), tex.roofMat);
  roof.position.set(0, 6.2, 0); roof.castShadow = true; g.add(roof);
  // Door + Striped Awning + Framed Window + Wall AC
  partBox(g, 1.6, 2.8, 0.2, 0x451a03, -1.6, 2.2, 3.32, 0.04);
  partBox(g, 2.6, 0.45, 1.3, 0xdc2626, -1.6, 3.9, 3.9, 0.06).rotation.x = 0.25;
  partBox(g, 2.2, 1.6, 0.2, 0x1e293b, 1.6, 3.3, 3.32, 0.04);
  partBox(g, 1.8, 1.25, 0.24, 0xfef08a, 1.6, 3.3, 3.34, 0.03, 0xf59e0b, 0.85);
  partBox(g, 1.1, 0.75, 0.65, 0xe2e8f0, 3.9, 2.4, 1.4, 0.06); // Wall AC unit
  g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
}