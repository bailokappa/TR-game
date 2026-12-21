import * as THREE from 'three';
import {
  partBox, partCyl, makeLabel, makeNPC, makeCherryTree, makePalmTree,
  makeBench, makeStreetLamp, makeBoat, makeJetSki
} from './props.js';

export function buildHubAndSchool(scene, tex, reg) {
  function makeBridge(x1, z1, x2, z2, width = 10) {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
    const g = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(width, 1.2, len), tex.woodMat);
    deck.receiveShadow = true; deck.castShadow = true; g.add(deck);
    [-width / 2 + 0.35, width / 2 - 0.35].forEach(rx => {
      partBox(g, 0.4, 0.35, len, 0x451a03, rx, 1.75, 0, 0.06);
      for (let p = -len / 2 + 1.5; p <= len / 2 - 1; p += 7) {
        partBox(g, 0.55, 2.2, 0.55, 0x451a03, rx, 1.0, p, 0.06);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 1.8 }));
        cap.position.set(rx, 2.25, p); g.add(cap);
      }
    });
    for (let p = -len / 2 + 8; p < len / 2 - 4; p += 18) partCyl(g, 1.0, 1.3, 4, 0x475569, 0, -1.8, p, 10);
    g.position.set((x1 + x2) / 2, 0.2, (z1 + z2) / 2); g.rotation.y = ang; scene.add(g);

    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
    if (Math.abs(dx) > Math.abs(dz)) {
      reg.addWalkBox(cx, cz, len, width, 0.8);
      reg.addSolid(cx, 1.8, cz - width / 2 + 0.35, len, 2.2, 0.5);
      reg.addSolid(cx, 1.8, cz + width / 2 - 0.35, len, 2.2, 0.5);
    } else {
      reg.addWalkBox(cx, cz, width, len, 0.8);
      reg.addSolid(cx - width / 2 + 0.35, 1.8, cz, 0.5, 2.2, len);
      reg.addSolid(cx + width / 2 - 0.35, 1.8, cz, 0.5, 2.2, len);
    }
  }
  reg.makeBridge = makeBridge;

  // ==================== CLEAN ANIME SPAWN POINT ====================
  partBox(scene, 54, 1.6, 54, tex.plazaMat, 0, 0, 0, 0.25);
  reg.addWalkBox(0, 0, 54, 54, 0.8);
  partBox(scene, 50, 0.08, 0.4, 0x38bdf8, 0, 0.82, 11, 0.02, 0x38bdf8, 1.8);
  partBox(scene, 50, 0.08, 0.4, 0x38bdf8, 0, 0.82, -11, 0.02, 0x38bdf8, 1.8);
  partCyl(scene, 5.2, 5.2, 0.2, 0xffffff, 0, 0.88, 0, 32, 0xe0f2fe, 0.9);
  makeLabel(scene, 'Welcome to Tokyo Revengers Game', 0, 8.2, 0, '#0f172a', '#ffffff', 17);

  partBox(scene, 9.5, 4.2, 0.35, 0xffffff, 0, 4.4, -7.5, 0.1);
  reg.addSolid(0, 4.4, -7.5, 9.5, 4.2, 0.35);
  makeLabel(scene, 'Events are not available now for this time', 0, 4.4, -7.1, '#ffffff', '#0f172a', 10.5);

  makeCherryTree(scene, -22, 0.8, 0, 1.05);
  makeCherryTree(scene, 22, 0.8, 0, 1.05);
  makeBench(scene, -9, 0.8, 22, Math.PI);
  makeBench(scene, 9, 0.8, 22, Math.PI);

  // Top-Left: Clean Shop Booth
  partBox(scene, 11, 5.8, 8, 0xf8fafc, -18, 3.7, -18, 0.2); reg.addSolid(-18, 3.7, -18, 11, 5.8, 8);
  partBox(scene, 11.4, 0.3, 8.4, 0x38bdf8, -18, 6.6, -18, 0.08, 0x0284c7, 1.4);
  partBox(scene, 7, 1.3, 2, tex.woodMat, -18, 1.45, -13.5, 0.08); reg.addSolid(-18, 1.45, -13.5, 7, 1.3, 2);
  makeNPC(scene, -18, 0.8, -11.5, { shirt: 0x2563eb, pants: 0x1e293b, hair: 0x0f172a, coat: 0xf8fafc, tag: 'Shopkeeper' });
  makeLabel(scene, 'SHOP', -18, 8.8, -18, '#0f172a', '#38bdf8', 11);

  // Top-Right: Clans Steel Desk + Laptop + Bright Sign
  partBox(scene, 11, 5.8, 8, 0x1e293b, 18, 3.7, -18, 0.2); reg.addSolid(18, 3.7, -18, 11, 5.8, 8);
  partBox(scene, 11.4, 0.35, 8.4, 0xfacc15, 18, 6.6, -18, 0.08, 0xfacc15, 1.6);
  partBox(scene, 6, 0.35, 3, 0x94a3b8, 18, 2.3, -13.2, 0.06); reg.addSolid(18, 2.3, -13.2, 6, 0.35, 3);
  partBox(scene, 1.4, 0.9, 0.1, 0x38bdf8, 18, 3.0, -13.7, 0.03, 0x38bdf8, 1.9);
  makeNPC(scene, 18, 0.8, -10.8, { shirt: 0xdc2626, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, tag: 'Clan Manager' });
  makeLabel(scene, 'CLANS', 18, 9.0, -18, '#fef08a', '#0f172a', 12);

  // Bottom-Left: Guide Glowing Ring Archway
  partBox(scene, 1.2, 7.5, 1.2, 0x334155, -21, 4.5, 18, 0.12); reg.addSolid(-21, 4.5, 18, 1.2, 7.5, 1.2);
  partBox(scene, 1.2, 7.5, 1.2, 0x334155, -15, 4.5, 18, 0.12); reg.addSolid(-15, 4.5, 18, 1.2, 7.5, 1.2);
  partBox(scene, 8.8, 1.0, 1.4, 0x1e293b, -18, 8.4, 18, 0.12);
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.24, 12, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 2.3 }));
  gRing.position.set(-18, 4.5, 18); scene.add(gRing);
  makeLabel(scene, 'GUIDE', -18, 10.8, 18, '#0369a1', '#ffffff', 11);

  // Bottom-Right: PvP Arena (Orange Circle + Rising Stars + Border)
  partCyl(scene, 6.2, 6.2, 0.25, 0xf97316, 18, 0.9, 18, 32, 0xea580c, 1.6);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.35, 10, 32), new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0xf97316, emissiveIntensity: 0.9 }));
  rim.rotation.x = Math.PI / 2; rim.position.set(18, 1.05, 18); scene.add(rim);
  for (let i = 0; i < 16; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xf97316, emissiveIntensity: 2.2 }));
    s.position.set(18 + (Math.random() - 0.5) * 8, 1.2 + Math.random() * 6, 18 + (Math.random() - 0.5) * 8);
    scene.add(s); reg.pvpStars.push(s);
  }
  makeLabel(scene, 'PVP ARENA', 18, 9.5, 18, '#9a3412', '#fed7aa', 12);

  // ==================== OXFORD x JAPAN SCHOOL ====================
  makeBridge(0, -167, 0, -206);
  partBox(scene, 42, 1.6, 46, 0x4ade80, -28, 0, -228, 0.25); reg.addWalkBox(-28, -228, 42, 46, 0.8);
  partBox(scene, 42, 1.6, 46, 0x4ade80, 28, 0, -228, 0.25); reg.addWalkBox(28, -228, 42, 46, 0.8);
  partBox(scene, 26, 1.6, 46, tex.plazaMat, 0, 0, -228, 0.2); reg.addWalkBox(0, -228, 26, 46, 0.8);

  // Left & Right Oxford Gothic Sandstone Buildings + Clock Tower
  [[-28, 15], [28, 13]].forEach(([bx, bh], idx) => {
    partBox(scene, 26, bh, 18, tex.sandstoneMat, bx, bh / 2 + 0.8, -234, 0.15);
    reg.addSolid(bx, bh / 2 + 0.8, -234, 26, bh, 18);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(16, 5.5, 4), tex.roofMat);
    roof.position.set(bx, bh + 3.5, -234); roof.rotation.y = Math.PI / 4; scene.add(roof);
    for (let f = 0; f < 3; f++) {
      partBox(scene, 20, 1.8, 18.2, 0x1e293b, bx, 3.6 + f * 3.8, -234, 0.04);
      partBox(scene, 19, 1.4, 18.3, 0xfef9c3, bx, 3.6 + f * 3.8, -234, 0.03, 0xfde047, 0.6);
    }
    if (idx === 0) {
      partBox(scene, 8.5, 24, 8.5, tex.sandstoneMat, -37, 12.8, -234, 0.12);
      partCyl(scene, 1.8, 1.8, 0.3, 0xfef9c3, -37, 20.5, -229.6, 16, 0xfef08a, 1.2).rotation.x = Math.PI / 2;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(5.5, 6, 4), tex.roofMat);
      spire.position.set(-37, 27.5, -234); spire.rotation.y = Math.PI / 4; scene.add(spire);
    }
  });
  // Central Oxford Stone Archway + Japanese Kawara Roof
  partBox(scene, 2.4, 9.5, 2.4, tex.sandstoneMat, -5.5, 5.5, -206, 0.1); reg.addSolid(-5.5, 5.5, -206, 2.4, 9.5, 2.4);
  partBox(scene, 2.4, 9.5, 2.4, tex.sandstoneMat, 5.5, 5.5, -206, 0.1); reg.addSolid(5.5, 5.5, -206, 2.4, 9.5, 2.4);
  partBox(scene, 14, 2.4, 2.8, tex.sandstoneMat, 0, 10.2, -206, 0.1);
  partBox(scene, 16.5, 1.2, 4.4, tex.roofMat, 0, 12.0, -206, 0.08);
  makeCherryTree(scene, -13, 0.8, -212, 1.15); makeCherryTree(scene, 13, 0.8, -212, 1.15);
  makeStreetLamp(scene, -8, 0.8, -216); makeStreetLamp(scene, 8, 0.8, -216, Math.PI);
  makeLabel(scene, 'School (Oxford × Japan)', 0, 26, -230, '#78350f', '#fef08a', 17);

  // ==================== PLAYGROUND (SAFE ZONE) & BEACH ====================
  makeBridge(0, 174, 0, 212);
  partBox(scene, 88, 1.6, 56, 0x22c55e, 0, 0, 238, 0.25); reg.addWalkBox(0, 238, 88, 56, 0.8);
  partBox(scene, 12, 0.1, 56, tex.plazaMat, 0, 0.83, 238, 0.02);
  makeLabel(scene, 'PLAYGROUND - SAFE ZONE', 0, 12.5, 238, '#14532d', '#86efac', 17);
  for (let i = -2; i <= 3; i++) makeBench(scene, i * 12 - 6, 0.8, 228, 0);
  // Drinks & Soaps/Snacks Booths
  [[-26, 0x0ea5e9, 'Drinks Stand'], [26, 0xf472b6, 'Soaps & Snacks']].forEach(([vx, col, tag]) => {
    partBox(scene, 7, 4.5, 5, 0xf8fafc, vx, 3.0, 250, 0.15); reg.addSolid(vx, 3.0, 250, 7, 4.5, 5);
    partBox(scene, 7.6, 0.7, 5.6, col, vx, 5.6, 250, 0.1);
    makeNPC(scene, vx, 0.8, 246, { shirt: col, pants: 0x1e293b, hair: 0x0f172a, tag });
  });

  // Beach + Pier + Palm Trees + Umbrellas + Sculpted Boats & Jet Skis
  partBox(scene, 102, 1.2, 40, tex.sandMat, 0, -0.1, 284, 0.25); reg.addWalkBox(0, 284, 102, 40, 0.5);
  partBox(scene, 6.5, 0.8, 28, tex.woodMat, 0, 0.4, 312, 0.1); reg.addWalkBox(0, 312, 6.5, 28, 0.8);
  makeLabel(scene, 'BEACH (Swim, Boats & Jet Skis)', 0, 10, 284, '#854d0e', '#fef9c3', 15);
  [-36, -18, 18, 36].forEach(px => makePalmTree(scene, px, 0.5, 274, 1.0));
  [[-24, 288, 0xef4444], [24, 288, 0x38bdf8]].forEach(([ux, uz, col]) => {
    partCyl(scene, 0.1, 0.1, 3.6, 0x78350f, ux, 2.3, uz, 8);
    const umb = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.1, 8), new THREE.MeshStandardMaterial({ color: col }));
    umb.position.set(ux, 4.2, uz); scene.add(umb);
    partBox(scene, 1.4, 0.35, 3.0, 0xf8fafc, ux + 1.8, 0.7, uz, 0.08);
  });
  makeBoat(scene, -24, -1.6, 322, 0xf8fafc, 0.15);
  makeBoat(scene, 24, -1.6, 322, 0xdc2626, -0.15);
  makeJetSki(scene, -10, -1.5, 318, 0x38bdf8, 0.2);
  makeJetSki(scene, 10, -1.5, 318, 0xfacc15, -0.2);
  makeJetSki(scene, 0, -1.5, 330, 0x22c55e, 0);
}
