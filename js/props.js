import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Subtle Fresnel Rim Light Shader Injection for Fighters & Bosses
export function addFresnelRim(mat, rimHex = 0x38bdf8, power = 3.0) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRimCol = { value: new THREE.Color(rimHex) };
    shader.uniforms.uRimPow = { value: power };
    shader.fragmentShader = 'uniform vec3 uRimCol;\nuniform float uRimPow;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      'float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0), uRimPow);\ngl_FragColor.rgb += uRimCol * fres * 0.45;\n#include <dithering_fragment>'
    );
  };
  return mat;
}

export function partBox(parent, w, h, d, colOrMat, x, y, z, r = 0.12, emissive = 0, eInt = 0) {
  const geo = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.25, h * 0.25, d * 0.25));
  const mat = colOrMat.isMaterial ? colOrMat : new THREE.MeshStandardMaterial({ color: colOrMat, roughness: 0.58, metalness: 0.08, emissive, emissiveIntensity: eInt, envMapIntensity: 0.4 });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
  return m;
}

export function partCyl(parent, rt, rb, h, col, x, y, z, seg = 12, emissive = 0, eInt = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, metalness: 0.15, emissive, emissiveIntensity: eInt, envMapIntensity: 0.45 }));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
  return m;
}

export function makeLabel(scene, text, x, y, z, bg = '#0f172a', fg = '#facc15', scale = 15) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(4, 4, 504, 104, 18); ctx.fill();
  ctx.strokeStyle = fg; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = fg; ctx.font = 'bold 28px Segoe UI, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 256, 56);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
  s.position.set(x, y, z); s.scale.set(scale, scale * 0.22, 1); scene.add(s);
}

// Huge Cable-Stayed Bridge (Zero-glare damp asphalt + red towers + diagonal steel cables)
export function makeCableBridge(scene, tex, reg, x1, z1, x2, z2, width = 20, deckY = 6.0, extraBig = false) {
  const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
  const g = new THREE.Group(), towerH = extraBig ? 46 : 30;
  const road = new THREE.Mesh(new THREE.BoxGeometry(width, 1.4, len), tex.wetAsphaltMat);
  road.position.y = -0.7; road.receiveShadow = true; road.castShadow = true; g.add(road);
  partBox(g, 0.35, 0.06, len, 0xeab308, 0, 0.02, 0, 0.01);
  [-width / 2 + 1.8, width / 2 - 1.8].forEach(sx => partBox(g, 2.8, 0.16, len, 0x64748b, sx, 0.05, 0, 0.04));
  [-width / 2 + 0.35, width / 2 - 0.35].forEach(rx => {
    partBox(g, 0.45, 0.4, len, 0xb91c1c, rx, 1.85, 0, 0.05);
    for (let p = -len / 2 + 4; p <= len / 2 - 4; p += 16) {
      partBox(g, 0.5, 2.2, 0.5, 0x334155, rx, 1.1, p, 0.05);
      partBox(g, 0.55, 0.32, 0.55, 0x38bdf8, rx, 2.4, p, 0.05, 0x38bdf8, 1.4);
    }
  });
  [-len * 0.28, len * 0.28].forEach(tz => {
    [-width / 2 + 0.8, width / 2 - 0.8].forEach(tx => {
      partBox(g, 1.6, towerH + 8, 1.8, 0xdc2626, tx, (towerH - 8) / 2, tz, 0.12);
      for (let c = 1; c <= 4; c++) {
        [tz - c * (len * 0.06), tz + c * (len * 0.06)].forEach(az => {
          const pA = new THREE.Vector3(tx, towerH - 2 - c * 2.2, tz), pB = new THREE.Vector3(tx, 1.2, az);
          const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, pA.distanceTo(pB), 6), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7 }));
          cab.position.copy(pA).add(pB).multiplyScalar(0.5);
          cab.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pB.clone().sub(pA).normalize()); g.add(cab);
        });
      }
    });
    partBox(g, width + 1, 1.8, 1.6, 0x991b1b, 0, towerH - 2, tz, 0.1);
    partBox(g, width, 1.4, 1.4, 0x991b1b, 0, towerH * 0.55, tz, 0.1);
  });
  for (let p = -len / 2 + 18; p < len / 2 - 12; p += 32) {
    partCyl(g, 1.6, 2.2, 10, 0x475569, -width * 0.3, -5.5, p, 10);
    partCyl(g, 1.6, 2.2, 10, 0x475569, width * 0.3, -5.5, p, 10);
  }
  g.position.set((x1 + x2) / 2, deckY, (z1 + z2) / 2); g.rotation.y = ang; scene.add(g);
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  if (Math.abs(dx) > Math.abs(dz)) {
    reg.addWalkBox(cx, cz, len + 6, width, deckY);
    reg.addSolid(cx, deckY + 1.2, cz - width / 2 + 0.35, len, 2.4, 0.5);
    reg.addSolid(cx, deckY + 1.2, cz + width / 2 - 0.35, len, 2.4, 0.5);
  } else {
    reg.addWalkBox(cx, cz, width, len + 6, deckY);
    reg.addSolid(cx - width / 2 + 0.35, deckY + 1.2, cz, 0.5, 2.4, len);
    reg.addSolid(cx + width / 2 - 0.35, deckY + 1.2, cz, 0.5, 2.4, len);
  }
}

// Fresnel Rim-Lit 15-Archetype NPC Builder
export function makeNPC(scene, x, y, z, { shirt, pants, hair, coat = null, hat = null, shades = false, prop = null, neon = 0, tag = '', rotY = 0 }) {
  const g = new THREE.Group();
  const cMat = addFresnelRim(new THREE.MeshStandardMaterial({ color: coat ?? shirt, roughness: 0.6 }), neon || 0x38bdf8, 3.2);
  partBox(g, 0.65, 1.45, 0.72, pants, -0.36, 0.75, 0, 0.08);
  partBox(g, 0.65, 1.45, 0.72, pants, 0.36, 0.75, 0, 0.08);
  partBox(g, 1.45, 1.55, 0.8, shirt, 0, 2.28, 0, 0.08);
  if (coat !== null) partBox(g, 1.62, 1.75, 0.92, cMat, 0, 2.15, -0.05, 0.08);
  if (neon) partBox(g, 1.52, 0.25, 0.88, neon, 0, 2.3, 0, 0.04, neon, 1.6);
  partBox(g, 0.58, 1.45, 0.65, coat ?? shirt, -1.06, 2.25, 0, 0.08);
  partBox(g, 0.58, 1.45, 0.65, coat ?? shirt, 1.06, 2.25, 0, 0.08);
  partBox(g, 1.05, 1.05, 1.05, 0xf3cfb6, 0, 3.62, 0, 0.1);
  partBox(g, 1.18, 0.45, 1.18, hair, 0, 4.15, -0.04, 0.08);
  partBox(g, 1.18, 0.95, 0.35, hair, 0, 3.72, -0.45, 0.08);
  if (shades) partBox(g, 0.95, 0.26, 0.16, 0x090d16, 0, 3.66, 0.54, 0.04);

  if (hat === 'cowboy') { partCyl(g, 1.25, 1.25, 0.12, 0x78350f, 0, 4.25, 0, 16); partCyl(g, 0.65, 0.75, 0.65, 0x92400e, 0, 4.6, 0, 14); }
  else if (hat === 'straw') { partCyl(g, 1.3, 1.3, 0.12, 0xeab308, 0, 4.22, 0, 16); partCyl(g, 0.68, 0.72, 0.48, 0xfacc15, 0, 4.48, 0, 14); }
  else if (hat === 'kasa') { const c = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.65, 14), new THREE.MeshStandardMaterial({ color: 0xd97706 })); c.position.set(0, 4.45, 0); g.add(c); }
  else if (hat === 'wizard') { partCyl(g, 1.25, 1.25, 0.12, 0x3b0764, 0, 4.22, 0, 16); const c = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.35, 12), new THREE.MeshStandardMaterial({ color: 0x581c87 })); c.position.set(0, 4.9, 0); g.add(c); }
  else if (hat === 'captain') { partCyl(g, 0.85, 0.75, 0.45, 0xf8fafc, 0, 4.38, 0, 14); partBox(g, 0.85, 0.14, 0.45, 0x0f172a, 0, 4.18, 0.45, 0.03); }
  else if (hat === 'goggles') partBox(g, 1.0, 0.3, 0.25, 0x38bdf8, 0, 4.1, 0.54, 0.06, 0x38bdf8, 1.6);
  else if (hat === 'hood') partBox(g, 1.32, 1.25, 1.28, shirt, 0, 3.68, -0.1, 0.1);
  else if (hat === 'chef') { partCyl(g, 0.55, 0.5, 0.7, 0xffffff, 0, 4.5, 0, 12); const pf = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 10), new THREE.MeshStandardMaterial({ color: 0xffffff })); pf.position.set(0, 4.95, 0); g.add(pf); }
  else if (hat === 'monocle') partCyl(g, 0.22, 0.22, 0.06, 0xfacc15, 0.25, 3.68, 0.56, 12, 0xfacc15, 1.2).rotation.x = Math.PI / 2;

  if (prop === 'cape') partBox(g, 1.8, 2.5, 0.16, 0x991b1b, 0, 1.85, -0.68, 0.05).rotation.x = 0.18;
  else if (prop === 'sword') { partBox(g, 0.16, 3.2, 0.26, 0xcbd5e1, 1.2, 2.4, 0.65, 0.04).rotation.x = 0.45; partBox(g, 0.65, 0.14, 0.2, 0xfacc15, 1.2, 1.5, 0.2, 0.03); }
  else if (prop === 'sack') { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x92400e })); b.position.set(1.35, 0.85, 0.2); g.add(b); }
  else if (prop === 'potions') { partCyl(g, 0.35, 0.45, 0.85, 0xa855f7, 1.35, 0.45, 0.4, 10, 0xa855f7, 1.6); partCyl(g, 0.28, 0.36, 0.65, 0xd946ef, -1.35, 0.35, 0.4, 10, 0xd946ef, 1.6); }
  else if (prop === 'chain') partBox(g, 0.75, 0.14, 0.1, 0xe2e8f0, 0, 2.75, 0.46, 0.02);

  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
  if (tag) makeLabel(scene, tag, x, y + 5.6, z, '#0f172a', '#ffffff', 9.5);
}

// Clearcoat Flake Shader Motorcycles!
export function makeMotorcycle(scene, x, y, z, tankColor, rotY = 0, isScooter = false) {
  const g = new THREE.Group();
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.12, clearcoat: 1.0 });
  const paint = new THREE.MeshPhysicalMaterial({ color: tankColor, metalness: 0.45, roughness: 0.22, clearcoat: 1.0, clearcoatRoughness: 0.08 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88 });
  [-1.35, 1.35].forEach(wz => {
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.18, 10, 18), tireMat);
    tire.rotation.y = Math.PI / 2; tire.position.set(0, 0.65, wz); tire.castShadow = true; g.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 10), chrome);
    rim.rotation.z = Math.PI / 2; rim.position.set(0, 0.65, wz); g.add(rim);
  });
  partBox(g, 0.55, 0.7, 1.5, 0x1e293b, 0, 0.95, 0, 0.1); partBox(g, 0.72, 0.65, 0.85, chrome, 0, 0.95, 0.1, 0.1);
  [-0.36, 0.36].forEach(ex => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.8, 8), chrome); p.rotation.x = Math.PI / 2; p.position.set(ex, 0.55, -0.5); g.add(p); });
  [-0.22, 0.22].forEach(fx => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.45, 8), chrome); f.rotation.x = -0.35; f.position.set(fx, 1.35, 1.05); g.add(f);
    partBox(g, 0.15, 0.12, 0.05, 0x0f172a, fx * 2.1, 2.25, 0.78, 0.02);
  });
  partBox(g, 1.15, 0.09, 0.09, chrome, 0, 1.98, 0.82, 0.03);
  partCyl(g, 0.24, 0.22, 0.25, 0xfef08a, 0, 1.62, 1.25, 10, 0xfef08a, 1.6).rotation.x = Math.PI / 2;
  if (isScooter) { partBox(g, 0.7, 1.1, 0.45, paint, 0, 1.25, 0.95, 0.15); partBox(g, 0.65, 0.2, 1.0, paint, 0, 0.58, 0.1, 0.08); partBox(g, 0.72, 0.35, 1.3, 0x1e293b, 0, 1.32, -0.55, 0.15); }
  else { partBox(g, 0.82, 0.55, 1.15, paint, 0, 1.56, 0.35, 0.22); partBox(g, 0.68, 0.32, 1.25, 0x0f172a, 0, 1.34, -0.65, 0.14); }
  partBox(g, 0.22, 0.18, 0.14, 0xef4444, 0, 1.35, -1.45, 0.04, 0xef4444, 1.4);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeHorse(scene, x, y, z, coatCol, rotY = 0) {
  const g = new THREE.Group(), maneCol = 0x1e1b18;
  partBox(g, 1.25, 1.35, 2.7, coatCol, 0, 2.05, 0, 0.4); partBox(g, 1.18, 1.25, 1.0, coatCol, 0, 2.15, 1.0, 0.35);
  [[-0.45, 0.95], [0.45, 0.95], [-0.45, -1.0], [0.45, -1.0]].forEach(([lx, lz]) => {
    partBox(g, 0.34, 1.0, 0.36, coatCol, lx, 1.25, lz, 0.1); partBox(g, 0.26, 0.75, 0.28, coatCol, lx, 0.55, lz, 0.08); partBox(g, 0.32, 0.22, 0.34, 0x0f172a, lx, 0.12, lz, 0.05);
  });
  partBox(g, 0.72, 1.45, 0.88, coatCol, 0, 2.95, 1.45, 0.2).rotation.x = 0.45;
  partBox(g, 0.62, 0.65, 1.35, coatCol, 0, 3.55, 2.05, 0.18).rotation.x = 0.38;
  partBox(g, 0.45, 0.42, 0.55, 0x451a03, 0, 3.32, 2.55, 0.15);
  partBox(g, 0.14, 0.38, 0.18, coatCol, -0.2, 4.02, 1.72, 0.04); partBox(g, 0.14, 0.38, 0.18, coatCol, 0.2, 4.02, 1.72, 0.04);
  partBox(g, 0.22, 1.25, 0.35, maneCol, 0, 3.15, 1.22, 0.08).rotation.x = 0.45;
  partBox(g, 0.28, 1.45, 0.28, maneCol, 0, 1.85, -1.55, 0.1).rotation.x = -0.35;
  partBox(g, 1.36, 0.22, 1.15, 0xb91c1c, 0, 2.75, -0.05, 0.06); partBox(g, 1.25, 0.28, 0.95, 0x78350f, 0, 2.86, -0.05, 0.1);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeBoat(scene, x, y, z, hullCol, rotY = 0) {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshPhysicalMaterial({ color: hullCol, roughness: 0.22, clearcoat: 0.9 });
  partBox(g, 4.8, 1.4, 9.5, hullMat, 0, 0.8, 0, 0.45); partBox(g, 3.8, 1.1, 3.2, hullMat, 0, 0.85, 5.2, 0.5).rotation.y = Math.PI / 4;
  partBox(g, 5.1, 0.25, 9.8, 0x0f172a, 0, 1.5, 0, 0.08); partBox(g, 4.0, 0.4, 6.2, 0xe2e8f0, 0, 1.15, -0.8, 0.1);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.0, 0.2), new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.05, transparent: true, opacity: 0.65 }));
  glass.position.set(0, 2.05, 1.6); glass.rotation.x = -0.5; g.add(glass);
  partBox(g, 1.2, 0.9, 0.9, 0xffffff, -1.0, 1.8, -0.2, 0.15); partBox(g, 1.2, 0.9, 0.9, 0xffffff, 1.0, 1.8, -0.2, 0.15);
  partBox(g, 3.6, 0.9, 1.1, 0xf8fafc, 0, 1.8, -3.5, 0.15); partBox(g, 0.9, 1.5, 1.1, 0x1e293b, 0, 1.5, -5.2, 0.15);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeJetSki(scene, x, y, z, col, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 2.1, 0.85, 4.4, 0xf8fafc, 0, 0.5, 0, 0.35); partBox(g, 1.7, 0.7, 2.2, col, 0, 0.9, 0.9, 0.3);
  partBox(g, 1.1, 0.55, 2.0, 0x0f172a, 0, 1.15, -0.6, 0.2);
  partBox(g, 0.35, 0.75, 0.35, 0x1e293b, 0, 1.35, 0.95, 0.08).rotation.x = -0.3;
  partBox(g, 1.35, 0.12, 0.12, 0x0f172a, 0, 1.7, 0.85, 0.04);
  [-1.05, 1.05].forEach(sx => partBox(g, 0.25, 0.35, 3.4, col, sx, 0.55, 0, 0.1));
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

// Organic Photoscanned-Feel Cherry Tree w/ Leaf Translucency
export function makeCherryTree(scene, x, y, z, s = 1, reg = null) {
  const g = new THREE.Group();
  partCyl(g, 0.42 * s, 0.72 * s, 3.2 * s, 0x5c3a21, 0, 1.6 * s, 0, 8);
  partCyl(g, 0.32 * s, 0.44 * s, 2.2 * s, 0x5c3a21, 0.25 * s, 3.6 * s, 0, 8).rotation.z = -0.18;
  const cols = [0xf9a8d4, 0xfbcfe8, 0xf472b6];
  [[0, 5.6, 0, 2.4], [-1.7, 4.9, 0.8, 1.85], [1.7, 5.0, -0.8, 1.9], [0.6, 5.3, 1.5, 1.75], [-0.7, 5.2, -1.5, 1.75]].forEach(([ox, oy, oz, r], i) => {
    const puff = new THREE.Mesh(
      new THREE.IcosahedronGeometry(r * s, 1),
      new THREE.MeshPhysicalMaterial({ color: cols[i % 3], roughness: 0.72, sheen: 0.7, sheenColor: new THREE.Color(0xfce7f3), emissive: 0xec4899, emissiveIntensity: 0.08 })
    );
    puff.position.set(ox * s, oy * s, oz * s); puff.castShadow = true; g.add(puff);
  });
  g.position.set(x, y, z); scene.add(g);
  if (reg && reg.treePositions) reg.treePositions.push({ x, y: y + 5 * s, z });
}

export function makePalmTree(scene, x, y, z, s = 1) {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) partCyl(g, (0.45 - i * 0.04) * s, (0.5 - i * 0.04) * s, 1.8 * s, 0x784824, i * 0.25 * s, (0.9 + i * 1.65) * s, 0, 8).rotation.z = -0.06 * i;
  const topX = 1.25 * s, topY = 10.2 * s;
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const f = partBox(g, 0.95 * s, 0.14 * s, 4.4 * s, a % 2 ? 0x16a34a : 0x22c55e, topX + Math.sin(ang) * 2 * s, topY - 0.2 * s, Math.cos(ang) * 2 * s, 0.05);
    f.rotation.y = ang; f.rotation.x = 0.25;
  }
  g.position.set(x, y, z); scene.add(g);
}

// Round Park Bench for Playground Lawns!
export function makeRoundBench(scene, x, y, z, reg = null) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.55, 8, 24), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.72 }));
  seat.rotation.x = Math.PI / 2; seat.position.y = 0.9; seat.castShadow = true; g.add(seat);
  const back = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.28, 8, 24), new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.75 }));
  back.rotation.x = Math.PI / 2; back.position.y = 1.65; g.add(back);
  partCyl(g, 1.8, 2.0, 1.4, 0x64748b, 0, 0.7, 0, 14);
  const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 }));
  bush.position.y = 2.0; g.add(bush);
  g.position.set(x, y, z); scene.add(g);
  if (reg) reg.addSolid(x, y + 1.5, z, 6.2, 3, 6.2);
}

export function makeStreetLamp(scene, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  partCyl(g, 0.16, 0.24, 6.8, 0x1e293b, 0, 3.4, 0, 8); partBox(g, 1.3, 0.22, 0.38, 0x1e293b, 0.55, 6.7, 0, 0.05);
  partBox(g, 0.75, 0.18, 0.32, 0xfef08a, 0.8, 6.55, 0, 0.04, 0xfef08a, 1.8);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeVending(scene, x, y, z, col = 0xdc2626, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 1.8, 3.3, 1.3, col, 0, 1.65, 0, 0.1); partBox(g, 1.35, 1.65, 0.12, 0xe0f2fe, 0, 2.1, 0.62, 0.04, 0x7dd3fc, 1.4);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeToroLantern(scene, x, y, z) {
  const g = new THREE.Group();
  partBox(g, 1.4, 0.5, 1.4, 0x94a3b8, 0, 0.25, 0, 0.05); partCyl(g, 0.32, 0.4, 1.6, 0x94a3b8, 0, 1.3, 0, 8);
  partBox(g, 1.0, 0.8, 1.0, 0xfef08a, 0, 2.4, 0, 0.08, 0xf59e0b, 1.6);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.85, 4), new THREE.MeshStandardMaterial({ color: 0x64748b })); cap.position.set(0, 3.2, 0); cap.rotation.y = Math.PI / 4; g.add(cap);
  g.position.set(x, y, z); scene.add(g);
}

export function makeBench(scene, x, y, z, rotY = 0) {
  const g = new THREE.Group();
  partBox(g, 4.6, 0.2, 1.4, 0x78350f, 0, 0.85, 0, 0.05); partBox(g, 4.6, 0.85, 0.2, 0x78350f, 0, 1.45, -0.62, 0.05);
  [-1.9, 1.9].forEach(lx => partBox(g, 0.22, 0.85, 1.25, 0x1e293b, lx, 0.42, 0, 0.04));
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}

export function makeSamuraiTower(scene, tex, x, y, z, reg) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 14.8, 5.2, 4), tex.cobbleMat);
  base.position.set(0, 2.6, 0); base.rotation.y = Math.PI / 4; base.castShadow = true; base.receiveShadow = true; g.add(base);
  reg.addSolid(x, y + 6, z, 19, 12, 19);
  [{ w: 14.8, h: 4.6, py: 7.4, rw: 18.6, ry: 10.4, rc: tex.roofMat }, { w: 11.8, h: 4.2, py: 12.2, rw: 15.2, ry: 15.0, rc: tex.roofMat }, { w: 8.8, h: 3.8, py: 16.6, rw: 12.0, ry: 19.0, rc: new THREE.MeshStandardMaterial({ color: 0x7f1d1d }) }, { w: 6.0, h: 3.2, py: 20.6, rw: 9.2, ry: 22.8, rc: tex.roofMat }].forEach(t => {
    partBox(g, t.w, t.h, t.w, 0xf8fafc, 0, t.py, 0, 0.1);
    partBox(g, t.w + 0.35, 0.4, t.w + 0.35, 0x451a03, 0, t.py + t.h * 0.42, 0, 0.04);
    partBox(g, t.w * 0.52, t.h * 0.42, t.w + 0.15, 0x29180c, 0, t.py, 0, 0.04);
    partBox(g, t.w + 0.15, t.h * 0.42, t.w * 0.52, 0x29180c, 0, t.py, 0, 0.04);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(t.rw * 0.72, 2.5, 4), t.rc);
    roof.position.set(0, t.ry, 0); roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
  });
  partBox(g, 0.85, 1.5, 0.85, 0xfacc15, 0, 24.6, 0, 0.1, 0xf59e0b, 1.2);
  g.position.set(x, y, z); scene.add(g);
  makeLabel(scene, 'Samurai Tower', x, y + 27.5, z, '#7f1d1d', '#fef08a', 11.5);
}

export function makeSkyscraper(scene, tex, x, y, z, w, h, d, bodyCol, signText, neonCol, reg) {
  const g = new THREE.Group();
  partBox(g, w, h, d, bodyCol, 0, h / 2, 0, 0.15); reg.addSolid(x, y + h / 2, z, w, h, d);
  partBox(g, w + 0.6, 0.7, d + 0.6, 0x1e293b, 0, h + 0.3, 0, 0.06);
  partBox(g, 2.2, 1.4, 1.8, 0x94a3b8, -w * 0.22, h + 1.1, 0, 0.08);
  for (let f = 1; f < Math.floor(h / 3.4); f++) {
    const fy = 1.8 + f * 3.2;
    partBox(g, w * 0.82, 1.45, d + 0.18, 0x0f172a, 0, fy, 0, 0.04);
    partBox(g, w * 0.74, 1.15, d + 0.24, f % 2 ? 0xfef08a : 0x38bdf8, 0, fy, 0, 0.03, f % 2 ? 0xf59e0b : 0x0284c7, 1.1);
    if (f % 2 === 0) partBox(g, w * 0.5, 0.35, 1.2, 0x334155, 0, fy - 0.9, d / 2 + 0.6, 0.04);
  }
  if (signText) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.8, 5.2, 0.4), new THREE.MeshBasicMaterial({ map: tex.signTex(signText, '#090d16', neonCol) }));
    s.position.set(w / 2 + 0.5, h * 0.62, d * 0.3); g.add(s);
  }
  g.position.set(x, y, z); scene.add(g);
}

export function makeDetailedHouse(scene, tex, x, y, z, wallCol, rotY, reg) {
  const g = new THREE.Group();
  partBox(g, 8.2, 5.2, 7.0, wallCol, 0, 2.6, 0, 0.12); reg.addSolid(x, y + 2.6, z, 8.2, 5.2, 7.0);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.1, 8.0), tex.roofMat); roof.position.set(0, 5.6, 0); roof.castShadow = true; g.add(roof);
  partBox(g, 1.6, 2.8, 0.2, 0x451a03, -1.6, 1.4, 3.52, 0.04);
  partBox(g, 2.6, 0.45, 1.3, 0xdc2626, -1.6, 3.1, 4.1, 0.06).rotation.x = 0.25;
  partBox(g, 2.2, 1.6, 0.2, 0x1e293b, 1.6, 2.6, 3.52, 0.04);
  partBox(g, 1.8, 1.25, 0.24, 0xfef08a, 1.6, 2.6, 3.54, 0.03, 0xf59e0b, 1.0);
  partBox(g, 1.1, 0.75, 0.65, 0xe2e8f0, 4.2, 1.8, 1.4, 0.06);
  g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
}