import * as THREE from 'three';
import { partBox, partCyl, makeLabel, makeCableBridge, makeNPC, makeCherryTree, makePalmTree, makeBench, makeBoat, makeJetSki } from './props.js';

export function buildHubAndSchool(scene, tex, reg) {
  const Y = 6.0;
  partBox(scene, 76, 8, 76, tex.plazaMat, 0, Y - 4, 0, 0.25); reg.addWalkBox(0, 0, 76, 76, Y);
  partBox(scene, 70, 0.08, 0.5, 0xdc2626, 0, Y + 0.03, 14, 0.02, 0xdc2626, 1.2);
  partBox(scene, 70, 0.08, 0.5, 0xdc2626, 0, Y + 0.03, -14, 0.02, 0xdc2626, 1.2);
  partCyl(scene, 5.5, 5.5, 0.16, 0xf8fafc, 0, Y + 0.08, 0, 32);
  makeLabel(scene, 'Welcome to Tokyo Warriors', 0, Y + 7.5, 0, '#0f172a', '#ef4444', 18);
  partBox(scene, 10, 4.4, 0.35, 0xf8fafc, 0, Y + 3.6, -9, 0.1); reg.addSolid(0, Y + 3.6, -9, 10, 4.4, 0.35);
  makeLabel(scene, 'Events are not available now for this time', 0, Y + 3.6, -8.5, '#f8fafc', '#0f172a', 10.5);
  makeCherryTree(scene, -32, Y, 0, 1.15, reg); makeCherryTree(scene, 32, Y, 0, 1.15, reg);
  makeBench(scene, -12, Y, 30, Math.PI); makeBench(scene, 12, Y, 30, Math.PI);

  // Shop Keeper BEFORE Shop Booth
  partBox(scene, 12, 6, 8, 0xf1f5f9, -24, Y + 3, -24, 0.2); reg.addSolid(-24, Y + 3, -24, 12, 6, 8);
  partBox(scene, 12.6, 0.4, 8.6, 0xdc2626, -24, Y + 6.2, -24, 0.08);
  partBox(scene, 8, 1.3, 2, tex.woodMat, -24, Y + 0.65, -18.5, 0.08); reg.addSolid(-24, Y + 0.65, -18.5, 8, 1.3, 2);
  makeNPC(scene, -24, Y, -15, { shirt: 0xffffff, pants: 0x78350f, hair: 0x451a03, hat: 'straw', tag: 'Shop Keeper' });
  makeLabel(scene, 'SHOP', -24, Y + 8.5, -24, '#0f172a', '#facc15', 11);

  // Guild Requiter BEFORE Clans Booth
  partBox(scene, 12, 6, 8, 0x1e293b, 24, Y + 3, -24, 0.2); reg.addSolid(24, Y + 3, -24, 12, 6, 8);
  partBox(scene, 12.6, 0.4, 8.6, 0xfacc15, 24, Y + 6.2, -24, 0.08);
  partBox(scene, 6.5, 0.35, 3, 0x94a3b8, 24, Y + 1.5, -18.5, 0.06); reg.addSolid(24, Y + 1.5, -18.5, 6.5, 0.35, 3);
  partBox(scene, 1.5, 0.9, 0.1, 0x38bdf8, 24, Y + 2.2, -19, 0.03, 0x38bdf8, 1.5);
  makeNPC(scene, 24, Y, -15, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, prop: 'cape', tag: 'Guild Requiter (Clans)' });
  makeLabel(scene, 'CLANS', 24, Y + 8.5, -24, '#fef08a', '#0f172a', 12);

  // Guide NPC BEFORE Guide Portal
  partBox(scene, 1.2, 8, 1.2, 0x334155, -29, Y + 4, 24, 0.12); reg.addSolid(-29, Y + 4, 24, 1.2, 8, 1.2);
  partBox(scene, 1.2, 8, 1.2, 0x334155, -19, Y + 4, 24, 0.12); reg.addSolid(-19, Y + 4, 24, 1.2, 8, 1.2);
  partBox(scene, 12, 1.1, 1.4, 0xb91c1c, -24, Y + 8.5, 24, 0.12);
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.25, 12, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.8 }));
  gRing.position.set(-24, Y + 4.2, 24); scene.add(gRing);
  makeNPC(scene, -24, Y, 17, { shirt: 0xf8fafc, pants: 0x1e3a8a, hair: 0x0f172a, coat: 0x2563eb, neon: 0x38bdf8, tag: 'Guide NPC', rotY: Math.PI });
  makeLabel(scene, 'GUIDE', -24, Y + 11, 24, '#0369a1', '#ffffff', 11);

  partCyl(scene, 6.8, 6.8, 0.25, 0xea580c, 24, Y + 0.12, 24, 32, 0xf97316, 1.4);
  reg.pvpPortal = { x: 24, z: 24, r: 6.2, target: new THREE.Vector3(165, 0.2, -230) };
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xf97316, emissiveIntensity: 1.8 }));
    s.position.set(24 + (Math.random() - 0.5) * 8, Y + 0.6 + Math.random() * 5.5, 24 + (Math.random() - 0.5) * 8);
    scene.add(s); reg.pvpStars.push({ mesh: s, baseY: Y + 0.6 });
  }
  makeLabel(scene, 'PVP ARENA (Walk In -> Brahman Ring)', 24, Y + 9, 24, '#9a3412', '#fed7aa', 13);

  // 3-FLOOR WALK-IN OXFORD UNIVERSITY
  makeCableBridge(scene, tex, reg, 0, -250, 0, -345, 20, Y, false);
  const sz = -425;
  partBox(scene, 160, 8, 160, 0x4ade80, 0, Y - 4, sz, 0.25); reg.addWalkBox(0, sz, 160, 160, Y);
  partBox(scene, 24, 0.1, 150, tex.plazaMat, 0, Y + 0.05, sz, 0.02);
  partBox(scene, 14, 5.5, 7, 0x1e293b, -18, Y + 2.75, sz + 88, 0.15); reg.addSolid(-18, Y + 2.75, sz + 88, 14, 5.5, 7);
  partBox(scene, 14.5, 0.4, 7.5, 0xdc2626, -18, Y + 5.7, sz + 88, 0.06);
  makeNPC(scene, -18, Y, sz + 81, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, prop: 'cape', tag: 'Guild Requiter (Clans)' });
  makeLabel(scene, 'CLANS STALL', -18, Y + 8, sz + 88, '#0f172a', '#facc15', 11);

  const wallH = 12;
  partBox(scene, 71, wallH, 3, tex.cobbleMat, -44.5, Y + wallH / 2, sz + 78, 0.1); reg.addSolid(-44.5, Y + wallH / 2, sz + 78, 71, wallH, 3);
  partBox(scene, 71, wallH, 3, tex.cobbleMat, 44.5, Y + wallH / 2, sz + 78, 0.1); reg.addSolid(44.5, Y + wallH / 2, sz + 78, 71, wallH, 3);
  partBox(scene, 160, wallH, 3, tex.cobbleMat, 0, Y + wallH / 2, sz - 78, 0.1); reg.addSolid(0, Y + wallH / 2, sz - 78, 160, wallH, 3);
  partBox(scene, 3, wallH, 156, tex.cobbleMat, -78.5, Y + wallH / 2, sz, 0.1); reg.addSolid(-78.5, Y + wallH / 2, sz, 3, wallH, 156);
  partBox(scene, 3, wallH, 156, tex.cobbleMat, 78.5, Y + wallH / 2, sz, 0.1); reg.addSolid(78.5, Y + wallH / 2, sz, 3, wallH, 156);
  partBox(scene, 24, 2, 6, tex.roofMat, 0, Y + 12.5, sz + 78, 0.1);

  partBox(scene, 34, 0.2, 26, tex.plazaMat, -44, Y + 0.08, sz + 52, 0.05);
  partBox(scene, 24, 6.5, 8, tex.sandstoneMat, -44, Y + 3.25, sz + 61, 0.12); reg.addSolid(-44, Y + 3.25, sz + 61, 24, 6.5, 8);
  partBox(scene, 18, 1.4, 2.2, tex.woodMat, -44, Y + 0.7, sz + 55, 0.08); reg.addSolid(-44, Y + 0.7, sz + 55, 18, 1.4, 2.2);
  makeNPC(scene, -44, Y, sz + 52.5, { shirt: 0xffffff, pants: 0x0f172a, hair: 0x0f172a, hat: 'chef', tag: 'Canteen Chef', rotY: Math.PI });
  makeLabel(scene, 'SCHOOL CAFE & CANTEEN', -44, Y + 8.5, sz + 60, '#78350f', '#fef08a', 13);
  [-52, -44, -36].forEach(tx => { partBox(scene, 3.2, 0.9, 3.2, tex.woodMat, tx, Y + 0.45, sz + 47, 0.08); makeBench(scene, tx, Y, sz + 44, 0); });
  partBox(scene, 8, 0.15, 8, 0x334155, -66, Y + 0.08, sz + 66, 0.05); makeBench(scene, -66, Y, sz + 67, 0);
  partCyl(scene, 0.4, 0.4, 1.2, 0x94a3b8, -63, Y + 0.6, sz + 65, 10);
  makeLabel(scene, 'SMOKING AREA', -66, Y + 4.5, sz + 66, '#1e293b', '#f87171', 9.5);

  const oxZ = sz - 24, f1Y = Y + 8, f2Y = Y + 16, roofY = Y + 24;
  partBox(scene, 31, 24, 2, tex.sandstoneMat, -22.5, Y + 12, oxZ + 29, 0.1); reg.addSolid(-22.5, Y + 12, oxZ + 29, 31, 24, 2);
  partBox(scene, 31, 24, 2, tex.sandstoneMat, 22.5, Y + 12, oxZ + 29, 0.1); reg.addSolid(22.5, Y + 12, oxZ + 29, 31, 24, 2);
  partBox(scene, 14, 14, 2, tex.sandstoneMat, 0, Y + 17, oxZ + 29, 0.1);
  partBox(scene, 76, 24, 2, tex.sandstoneMat, 0, Y + 12, oxZ - 29, 0.1); reg.addSolid(0, Y + 12, oxZ - 29, 76, 24, 2);
  partBox(scene, 2, 24, 60, tex.sandstoneMat, -37, Y + 12, oxZ, 0.1); reg.addSolid(-37, Y + 12, oxZ, 2, 24, 60);
  partBox(scene, 2, 24, 60, tex.sandstoneMat, 37, Y + 12, oxZ, 0.1); reg.addSolid(37, Y + 12, oxZ, 2, 24, 60);
  partBox(scene, 12, 16, 12, tex.sandstoneMat, -32, roofY + 8, oxZ + 22, 0.1);
  partCyl(scene, 2.2, 2.2, 0.3, 0xfef9c3, -32, roofY + 12, oxZ + 28.1, 16, 0xfef08a, 1.2).rotation.x = Math.PI / 2;
  const spire = new THREE.Mesh(new THREE.ConeGeometry(8, 8, 4), tex.roofMat); spire.position.set(-32, roofY + 20, oxZ + 22); spire.rotation.y = Math.PI / 4; scene.add(spire);
  makeLabel(scene, 'OXFORD UNIVERSITY (TOKYO WARRIORS)', 0, roofY + 12, oxZ + 26, '#78350f', '#fef08a', 20);

  [f1Y, f2Y].forEach(fy => {
    partBox(scene, 28, 0.6, 58, tex.woodSlatMat, -22, fy - 0.3, oxZ, 0.05); reg.addWalkBox(-22, oxZ, 28, 58, fy);
    partBox(scene, 28, 0.6, 58, tex.woodSlatMat, 22, fy - 0.3, oxZ, 0.05); reg.addWalkBox(22, oxZ, 28, 58, fy);
    partBox(scene, 16, 0.6, 22, tex.woodSlatMat, 0, fy - 0.3, oxZ + 18, 0.05); reg.addWalkBox(0, oxZ + 18, 16, 22, fy);
    partBox(scene, 16, 0.6, 14, tex.woodSlatMat, 0, fy - 0.3, oxZ - 21, 0.05); reg.addWalkBox(0, oxZ - 21, 16, 14, fy);
  });
  partBox(scene, 78, 1.2, 62, tex.roofMat, 0, roofY + 0.6, oxZ, 0.1);
  for (let s = 1; s <= 8; s++) {
    const sy1 = Y + s, sz1 = oxZ + 4 - s * 2.2;
    partBox(scene, 8, 1, 2.4, 0xfef3c7, 0, sy1 - 0.5, sz1, 0.04); partBox(scene, 4.5, 1.05, 2.45, 0xb91c1c, 0, sy1 - 0.48, sz1, 0.04); reg.addWalkBox(0, sz1, 8, 2.6, sy1);
    const sy2 = f1Y + s, sz2 = oxZ - 15 + s * 2.2;
    partBox(scene, 8, 1, 2.4, 0xfef3c7, 0, sy2 - 0.5, sz2, 0.04); partBox(scene, 4.5, 1.05, 2.45, 0xb91c1c, 0, sy2 - 0.48, sz2, 0.04); reg.addWalkBox(0, sz2, 8, 2.6, sy2);
  }
  makeLabel(scene, 'GRAND LUXURY STAIRS (Walk Up 1F & 2F)', 0, Y + 5.5, oxZ + 4, '#7f1d1d', '#fde047', 12);

  [[-22, oxZ + 12, 'PRINCIPAL OFFICE (Game Rules)'], [-22, oxZ - 12, 'DISCIPLINE OFFICE (PvP & Bans)'], [22, oxZ + 12, 'VICE PRINCIPAL (Quests)'], [22, oxZ - 12, 'CLAN REGISTRY (Create & Wars)']].forEach(([ox, oz, title]) => {
    partBox(scene, 14, 1.2, 4, tex.woodMat, ox, Y + 0.6, oz, 0.08); reg.addSolid(ox, Y + 0.6, oz, 14, 1.2, 4); makeLabel(scene, title, ox, Y + 4.5, oz, '#1e293b', '#facc15', 11);
  });
  partBox(scene, 1.0, 5.5, 14, 0x0f172a, -34, f1Y + 3.5, oxZ, 0.08);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.8, 13), new THREE.MeshBasicMaterial({ map: tex.signTex('GAME TRAILER', '#090d16', '#ef4444', 'PROJECTOR ROOM') }));
  screen.position.set(-33.3, f1Y + 3.5, oxZ); scene.add(screen);
  makeLabel(scene, '1F: PROJECTOR ROOM (Trailers)', -22, f1Y + 5.5, oxZ, '#7f1d1d', '#fef08a', 12);
  partBox(scene, 14, 1.2, 6, tex.woodMat, 22, f1Y + 0.6, oxZ, 0.08);
  makeLabel(scene, '1F: 3 CLANS MEETING (Wars & Subs)', 22, f1Y + 5.5, oxZ, '#0f172a', '#38bdf8', 12);
  makeLabel(scene, '2F: BIGGEST CLAN ROOM', -22, f2Y + 5.5, oxZ, '#7f1d1d', '#facc15', 12);
  makeLabel(scene, '2F: 2ND BIGGEST CLAN', 22, f2Y + 5.5, oxZ + 12, '#1e3a8a', '#ffffff', 11);
  makeLabel(scene, '2F: 3RD BIGGEST CLAN', 22, f2Y + 5.5, oxZ - 12, '#14532d', '#86efac', 11);
  makeCherryTree(scene, -24, Y, sz + 64, 1.15, reg); makeCherryTree(scene, 24, Y, sz + 64, 1.15, reg);

  // PLAYGROUND & BEACH
  makeCableBridge(scene, tex, reg, 0, 264, 0, 446, 24, Y, true);
  partBox(scene, 110, 8, 70, 0x22c55e, 0, Y - 4, 480, 0.25); reg.addWalkBox(0, 480, 110, 70, Y);
  partBox(scene, 16, 0.1, 70, tex.plazaMat, 0, Y + 0.05, 480, 0.02);
  makeLabel(scene, 'PLAYGROUND - SAFE ZONE', 0, Y + 12, 480, '#14532d', '#86efac', 18);
  for (let i = -3; i <= 3; i++) makeBench(scene, i * 13, Y, 468, 0);

  partBox(scene, 8, 4.8, 5, 0x3b0764, -30, Y + 2.4, 494, 0.15); reg.addSolid(-30, Y + 2.4, 494, 8, 4.8, 5);
  partBox(scene, 8.6, 0.7, 5.6, 0xa855f7, -30, Y + 5.1, 494, 0.1, 0xa855f7, 1.4);
  makeNPC(scene, -30, Y, 489, { shirt: 0x3b0764, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e1b4b, hat: 'wizard', prop: 'potions', neon: 0xa855f7, tag: 'Potions Seller', rotY: Math.PI });

  partBox(scene, 8, 4.8, 5, 0xf8fafc, 30, Y + 2.4, 494, 0.15); reg.addSolid(30, Y + 2.4, 494, 8, 4.8, 5);
  partBox(scene, 8.6, 0.7, 5.6, 0x0ea5e9, 30, Y + 5.1, 494, 0.1);
  makeNPC(scene, 30, Y, 489, { shirt: 0x0ea5e9, pants: 0x1e293b, hair: 0x0f172a, tag: 'Drinks & Soaps', rotY: Math.PI });

  makeCableBridge(scene, tex, reg, 0, 514, 0, 736, 26, Y, true);
  partBox(scene, 140, 7.5, 48, tex.sandMat, 0, 1.75, 759, 0.2); reg.addWalkBox(0, 759, 140, 48, 5.5);
  partBox(scene, 140, 5.5, 16, tex.sandMat, 0, 1.0, 791, 0.2);  reg.addWalkBox(0, 791, 140, 16, 3.75);
  partBox(scene, 140, 3.8, 16, tex.sandMat, 0, 0.1, 807, 0.2);  reg.addWalkBox(0, 807, 140, 16, 2.0);
  partBox(scene, 140, 2.2, 16, tex.sandMat, 0, -0.9, 823, 0.2); reg.addWalkBox(0, 823, 140, 16, 0.2);
  partBox(scene, 8, 0.8, 36, tex.woodMat, 0, 2.4, 816, 0.1); reg.addWalkBox(0, 816, 8, 36, 2.8);
  makeLabel(scene, 'BEACH (Swim, Boats & Jet Skis)', 0, 15, 765, '#854d0e', '#fef9c3', 17);
  [-48, -22, 22, 48].forEach(px => makePalmTree(scene, px, 5.5, 750, 1.1));
  makeNPC(scene, -6, 2.8, 802, { shirt: 0xf8fafc, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e3a8a, hat: 'captain', tag: 'Boats Seller', rotY: Math.PI });
  makeBoat(scene, -28, -1.6, 840, 0xf8fafc, 0.15); makeBoat(scene, 28, -1.6, 840, 0xdc2626, -0.15);
  makeJetSki(scene, -12, -1.5, 834, 0x38bdf8, 0.2); makeJetSki(scene, 12, -1.5, 834, 0xfacc15, -0.2);
  makeJetSki(scene, 0, -1.5, 852, 0x22c55e, 0);
}