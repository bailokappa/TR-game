import * as THREE from 'three';
import {
  partBox, partCyl, makeLabel, makeCableBridge, makeNPC,
  makeCherryTree, makePalmTree, makeBench, makeStreetLamp, makeBoat, makeJetSki
} from './props.js';

export function buildHubAndSchool(scene, tex, reg) {
  const Y = 6.0; // Elevated world deck height!

  // ==================== 1. CLEAN ANIME SPAWN HUB ====================
  partBox(scene, 76, 8, 76, tex.plazaMat, 0, Y - 4, 0, 0.25);
  reg.addWalkBox(0, 0, 76, 76, Y);
  partBox(scene, 70, 0.08, 0.5, 0xdc2626, 0, Y + 0.03, 14, 0.02); // Red anime trim
  partBox(scene, 70, 0.08, 0.5, 0xdc2626, 0, Y + 0.03, -14, 0.02);

  // White Spawn Circle + Welcome to Tokyo Warriors + Event Board
  partCyl(scene, 5.5, 5.5, 0.16, 0xf8fafc, 0, Y + 0.08, 0, 32);
  makeLabel(scene, 'Welcome to Tokyo Warriors', 0, Y + 7.5, 0, '#0f172a', '#ef4444', 18);
  partBox(scene, 10, 4.4, 0.35, 0xf8fafc, 0, Y + 3.6, -9, 0.1);
  reg.addSolid(0, Y + 3.6, -9, 10, 4.4, 0.35);
  makeLabel(scene, 'Events are not available now for this time', 0, Y + 3.6, -8.5, '#f8fafc', '#0f172a', 10.5);

  makeCherryTree(scene, -32, Y, 0, 1.15, reg);
  makeCherryTree(scene, 32, Y, 0, 1.15, reg);
  makeBench(scene, -12, Y, 30, Math.PI);
  makeBench(scene, 12, Y, 30, Math.PI);

  // Top-Left: Shop Booth (spacious spacing so player never snags)
  partBox(scene, 12, 6, 8, 0xf1f5f9, -24, Y + 3, -24, 0.2); reg.addSolid(-24, Y + 3, -24, 12, 6, 8);
  partBox(scene, 12.6, 0.4, 8.6, 0xdc2626, -24, Y + 6.2, -24, 0.08);
  partBox(scene, 8, 1.3, 2, tex.woodMat, -24, Y + 0.65, -18, 0.08); reg.addSolid(-24, Y + 0.65, -18, 8, 1.3, 2);
  makeNPC(scene, -24, Y, -15.5, { shirt: 0x2563eb, pants: 0x1e293b, hair: 0x0f172a, coat: 0xf8fafc, tag: 'Shopkeeper' });
  makeLabel(scene, 'SHOP', -24, Y + 8.5, -24, '#0f172a', '#facc15', 11);

  // Top-Right: Clans Steel Table + Laptop + Sitting Man
  partBox(scene, 12, 6, 8, 0x1e293b, 24, Y + 3, -24, 0.2); reg.addSolid(24, Y + 3, -24, 12, 6, 8);
  partBox(scene, 12.6, 0.4, 8.6, 0xfacc15, 24, Y + 6.2, -24, 0.08);
  partBox(scene, 6.5, 0.35, 3, 0x94a3b8, 24, Y + 1.5, -18, 0.06); reg.addSolid(24, Y + 1.5, -18, 6.5, 0.35, 3);
  partBox(scene, 1.5, 0.9, 0.1, 0x38bdf8, 24, Y + 2.2, -18.5, 0.03, 0x38bdf8, 1.2);
  makeNPC(scene, 24, Y, -15.5, { shirt: 0xdc2626, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, tag: 'Clan Manager' });
  makeLabel(scene, 'CLANS', 24, Y + 8.5, -24, '#fef08a', '#0f172a', 12);

  // Bottom-Left: Guide Portal (wide opening so you can walk right through!)
  partBox(scene, 1.2, 8, 1.2, 0x334155, -29, Y + 4, 24, 0.12); reg.addSolid(-29, Y + 4, 24, 1.2, 8, 1.2);
  partBox(scene, 1.2, 8, 1.2, 0x334155, -19, Y + 4, 24, 0.12); reg.addSolid(-19, Y + 4, 24, 1.2, 8, 1.2);
  partBox(scene, 12, 1.1, 1.4, 0xb91c1c, -24, Y + 8.5, 24, 0.12);
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.25, 12, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.6 }));
  gRing.position.set(-24, Y + 4.2, 24); scene.add(gRing);
  makeLabel(scene, 'GUIDE', -24, Y + 11, 24, '#0369a1', '#ffffff', 11);

  // Bottom-Right: PvP Arena Teleport Portal -> Teleports straight to Brahman's Fighting Ring!
  partCyl(scene, 6.8, 6.8, 0.25, 0xea580c, 24, Y + 0.12, 24, 32, 0xf97316, 1.1);
  reg.pvpPortal = { x: 24, z: 24, r: 6.2, target: new THREE.Vector3(165, 0.2, -230) };
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xf97316, emissiveIntensity: 1.6 }));
    s.position.set(24 + (Math.random() - 0.5) * 8, Y + 0.6 + Math.random() * 5.5, 24 + (Math.random() - 0.5) * 8);
    scene.add(s); reg.pvpStars.push({ mesh: s, baseY: Y + 0.6 });
  }
  makeLabel(scene, 'PVP ARENA (Walk In -> Brahman Ring)', 24, Y + 9, 24, '#9a3412', '#fed7aa', 13);

  // ==================== 2. 3-FLOOR WALK-IN OXFORD UNIVERSITY (ABOVE TOWN 3) ====================
  makeCableBridge(scene, tex, reg, 0, -252, 0, -345, 20, Y, false);
  const sz = -425; // School Island Center: 160x160!
  partBox(scene, 160, 8, 160, 0x4ade80, 0, Y - 4, sz, 0.25);
  reg.addWalkBox(0, sz, 160, 160, Y);
  partBox(scene, 24, 0.1, 150, tex.plazaMat, 0, Y + 0.05, sz, 0.02); // Central stone walkway

  // Clans Stall OUTSIDE the School Gate (right where you arrive from Town 3!)
  partBox(scene, 14, 5.5, 7, 0x1e293b, -18, Y + 2.75, sz + 88, 0.15); reg.addSolid(-18, Y + 2.75, sz + 88, 14, 5.5, 7);
  partBox(scene, 14.5, 0.4, 7.5, 0xdc2626, -18, Y + 5.7, sz + 88, 0.06);
  makeNPC(scene, -18, Y, sz + 82, { shirt: 0xdc2626, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, tag: 'Clans Stall (School Gate)' });
  makeLabel(scene, 'CLANS STALL', -18, Y + 8, sz + 88, '#0f172a', '#facc15', 11);

  // 17-Foot Cobblestone Border Wall around School Island (with wide 18-unit front entrance gate!)
  const wallH = 12;
  partBox(scene, 71, wallH, 3, tex.cobbleMat, -44.5, Y + wallH / 2, sz + 78, 0.1); reg.addSolid(-44.5, Y + wallH / 2, sz + 78, 71, wallH, 3);
  partBox(scene, 71, wallH, 3, tex.cobbleMat, 44.5, Y + wallH / 2, sz + 78, 0.1); reg.addSolid(44.5, Y + wallH / 2, sz + 78, 71, wallH, 3);
  partBox(scene, 160, wallH, 3, tex.cobbleMat, 0, Y + wallH / 2, sz - 78, 0.1); reg.addSolid(0, Y + wallH / 2, sz - 78, 160, wallH, 3);
  partBox(scene, 3, wallH, 156, tex.cobbleMat, -78.5, Y + wallH / 2, sz, 0.1); reg.addSolid(-78.5, Y + wallH / 2, sz, 3, wallH, 156);
  partBox(scene, 3, wallH, 156, tex.cobbleMat, 78.5, Y + wallH / 2, sz, 0.1); reg.addSolid(78.5, Y + wallH / 2, sz, 3, wallH, 156);
  // Japanese Kawara Gate Roof over Entrance
  partBox(scene, 24, 2, 6, tex.roofMat, 0, Y + 12.5, sz + 78, 0.1);

  // LEFT SIDE INSIDE GATE: Cafe / Canteen + Row of Items + Chef + Sitting Area + Corner Smoking Area
  partBox(scene, 34, 0.2, 26, tex.plazaMat, -44, Y + 0.08, sz + 52, 0.05);
  partBox(scene, 24, 6.5, 8, tex.sandstoneMat, -44, Y + 3.25, sz + 61, 0.12); reg.addSolid(-44, Y + 3.25, sz + 61, 24, 6.5, 8);
  partBox(scene, 18, 1.4, 2.2, tex.woodMat, -44, Y + 0.7, sz + 55, 0.08); reg.addSolid(-44, Y + 0.7, sz + 55, 18, 1.4, 2.2); // Food Showcase Counter
  partBox(scene, 17, 1.1, 1.6, tex.glassMat, -44, Y + 1.9, sz + 55, 0.05);
  makeNPC(scene, -44, Y, sz + 56.5, { shirt: 0xffffff, pants: 0x0f172a, hair: 0x0f172a, hat: 'chef', tag: 'Canteen Chef' });
  makeLabel(scene, 'SCHOOL CAFE & CANTEEN', -44, Y + 8.5, sz + 60, '#78350f', '#fef08a', 13);
  [-52, -44, -36].forEach(tx => {
    partBox(scene, 3.2, 0.9, 3.2, tex.woodMat, tx, Y + 0.45, sz + 47, 0.08);
    makeBench(scene, tx, Y, sz + 44, 0);
  });
  // Corner Smoking Area (bench + ashtray bin + sign)
  partBox(scene, 8, 0.15, 8, 0x334155, -66, Y + 0.08, sz + 66, 0.05);
  makeBench(scene, -66, Y, sz + 67, 0);
  partCyl(scene, 0.4, 0.4, 1.2, 0x94a3b8, -63, Y + 0.6, sz + 65, 10);
  makeLabel(scene, 'SMOKING AREA', -66, Y + 4.5, sz + 66, '#1e293b', '#f87171', 9.5);

  // MASSIVE 3-FLOOR WALK-IN OXFORD UNIVERSITY BUILDING (76 wide x 60 deep x 24 high, wide open front/corridor!)
  const oxZ = sz - 24;
  const f1Y = Y + 8, f2Y = Y + 16, roofY = Y + 24;
  // Exterior Walls with giant 14-unit central front opening
  partBox(scene, 31, 24, 2, tex.sandstoneMat, -22.5, Y + 12, oxZ + 29, 0.1); reg.addSolid(-22.5, Y + 12, oxZ + 29, 31, 24, 2);
  partBox(scene, 31, 24, 2, tex.sandstoneMat, 22.5, Y + 12, oxZ + 29, 0.1); reg.addSolid(22.5, Y + 12, oxZ + 29, 31, 24, 2);
  partBox(scene, 14, 14, 2, tex.sandstoneMat, 0, Y + 17, oxZ + 29, 0.1); // Above front door
  partBox(scene, 76, 24, 2, tex.sandstoneMat, 0, Y + 12, oxZ - 29, 0.1); reg.addSolid(0, Y + 12, oxZ - 29, 76, 24, 2);
  partBox(scene, 2, 24, 60, tex.sandstoneMat, -37, Y + 12, oxZ, 0.1); reg.addSolid(-37, Y + 12, oxZ, 2, 24, 60);
  partBox(scene, 2, 24, 60, tex.sandstoneMat, 37, Y + 12, oxZ, 0.1); reg.addSolid(37, Y + 12, oxZ, 2, 24, 60);

  // Oxford Clock Tower & Roof Spires
  partBox(scene, 12, 16, 12, tex.sandstoneMat, -32, roofY + 8, oxZ + 22, 0.1);
  partCyl(scene, 2.2, 2.2, 0.3, 0xfef9c3, -32, roofY + 12, oxZ + 28.1, 16, 0xfef08a, 1.0).rotation.x = Math.PI / 2;
  const spire = new THREE.Mesh(new THREE.ConeGeometry(8, 8, 4), tex.roofMat);
  spire.position.set(-32, roofY + 20, oxZ + 22); spire.rotation.y = Math.PI / 4; scene.add(spire);
  makeLabel(scene, 'OXFORD UNIVERSITY (TOKYO WARRIORS)', 0, roofY + 12, oxZ + 26, '#78350f', '#fef08a', 20);

  // 1st Floor & 2nd Floor Slabs (with center stairwell cutout so stairs go straight up!)
  [f1Y, f2Y].forEach(fy => {
    partBox(scene, 28, 0.6, 58, tex.woodSlatMat, -22, fy - 0.3, oxZ, 0.05); reg.addWalkBox(-22, oxZ, 28, 58, fy);
    partBox(scene, 28, 0.6, 58, tex.woodSlatMat, 22, fy - 0.3, oxZ, 0.05); reg.addWalkBox(22, oxZ, 28, 58, fy);
    partBox(scene, 16, 0.6, 22, tex.woodSlatMat, 0, fy - 0.3, oxZ + 18, 0.05); reg.addWalkBox(0, oxZ + 18, 16, 22, fy);
    partBox(scene, 16, 0.6, 14, tex.woodSlatMat, 0, fy - 0.3, oxZ - 21, 0.05); reg.addWalkBox(0, oxZ - 21, 16, 14, fy);
  });
  partBox(scene, 78, 1.2, 62, tex.roofMat, 0, roofY + 0.6, oxZ, 0.1);

  // GRAND LUXURY CENTRAL STAIRCASE (Ground -> 1st Floor -> 2nd Floor)
  function buildStairFlight(startY, startZ, dirZ) {
    for (let s = 1; s <= 8; s++) {
      const sy = startY + s;
      const szStep = startZ + dirZ * s * 2.2;
      partBox(scene, 8, 1.0, 2.4, 0xfef3c7, 0, sy - 0.5, szStep, 0.04); // Marble step
      partBox(scene, 4.5, 1.05, 2.45, 0xb91c1c, 0, sy - 0.48, szStep, 0.04); // Red luxury carpet runner!
      reg.addWalkBox(0, szStep, 8, 2.6, sy);
    }
  }
  buildStairFlight(Y, oxZ + 4, -1);     // Ground (Y=6) -> 1st Floor (Y=14)
  buildStairFlight(f1Y, oxZ - 15, 1);   // 1st Floor (Y=14) -> 2nd Floor (Y=22)
  makeLabel(scene, 'GRAND LUXURY STAIRS (Walk Up to 1st & 2nd Floors)', 0, Y + 5.5, oxZ + 4, '#7f1d1d', '#fde047', 12);

  // Ground Floor Named Offices (Principal, Vice Principal, Clan Registry, Discipline)
  [
    [-22, oxZ + 12, 'PRINCIPAL OFFICE (Game Rules & Ranks)'],
    [-22, oxZ - 12, 'DISCIPLINE OFFICE (PvP & Bans)'],
    [22, oxZ + 12, 'VICE PRINCIPAL (Quests & Guilds)'],
    [22, oxZ - 12, 'CLAN REGISTRY (Create & Wars)']
  ].forEach(([ox, oz, title]) => {
    partBox(scene, 14, 1.2, 4, tex.woodMat, ox, Y + 0.6, oz, 0.08); reg.addSolid(ox, Y + 0.6, oz, 14, 1.2, 4);
    makeLabel(scene, title, ox, Y + 4.5, oz, '#1e293b', '#facc15', 11);
  });

  // 1st Floor: Projector Trailer Room (Left) & 3-Clan War Meeting Room (Right)
  partBox(scene, 1.0, 5.5, 14, 0x0f172a, -34, f1Y + 3.5, oxZ, 0.08);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.8, 13), new THREE.MeshBasicMaterial({ map: tex.signTex('GAME TRAILER', '#090d16', '#ef4444', 'PROJECTOR ROOM') }));
  screen.position.set(-33.3, f1Y + 3.5, oxZ); scene.add(screen);
  makeLabel(scene, '1F: PROJECTOR ROOM (Trailers)', -22, f1Y + 5.5, oxZ, '#7f1d1d', '#fef08a', 12);
  partBox(scene, 14, 1.2, 6, tex.woodMat, 22, f1Y + 0.6, oxZ, 0.08);
  makeLabel(scene, '1F: 3 CLANS MEETING (Wars & Subs)', 22, f1Y + 5.5, oxZ, '#0f172a', '#38bdf8', 12);

  // 2nd Floor: Biggest Clan, 2nd Biggest Clan, 3rd Biggest Clan Rooms
  makeLabel(scene, '2F: BIGGEST CLAN ROOM', -22, f2Y + 5.5, oxZ, '#7f1d1d', '#facc15', 12);
  makeLabel(scene, '2F: 2ND BIGGEST CLAN', 22, f2Y + 5.5, oxZ + 12, '#1e3a8a', '#ffffff', 11);
  makeLabel(scene, '2F: 3RD BIGGEST CLAN', 22, f2Y + 5.5, oxZ - 12, '#14532d', '#86efac', 11);

  makeCherryTree(scene, -24, Y, sz + 64, 1.15, reg);
  makeCherryTree(scene, 24, Y, sz + 64, 1.15, reg);

  // ==================== 3. PLAYGROUND & BEACH (EXTRA BIGGEST CABLE BRIDGES!) ====================
  makeCableBridge(scene, tex, reg, 0, 265, 0, 445, 24, Y, true); // Giant Bridge 1 (180 units long!)
  partBox(scene, 110, 8, 70, 0x22c55e, 0, Y - 4, 480, 0.25); reg.addWalkBox(0, 480, 110, 70, Y);
  partBox(scene, 16, 0.1, 70, tex.plazaMat, 0, Y + 0.05, 480, 0.02);
  makeLabel(scene, 'PLAYGROUND - SAFE ZONE', 0, Y + 12, 480, '#14532d', '#86efac', 18);
  for (let i = -3; i <= 3; i++) makeBench(scene, i * 13, Y, 468, 0);
  [[-30, 0x0ea5e9, 'Drinks Stand'], [30, 0xf472b6, 'Soaps & Snacks']].forEach(([vx, col, tag]) => {
    partBox(scene, 8, 4.8, 5, 0xf8fafc, vx, Y + 2.4, 494, 0.15); reg.addSolid(vx, Y + 2.4, 494, 8, 4.8, 5);
    partBox(scene, 8.6, 0.7, 5.6, col, vx, Y + 5.1, 494, 0.1);
    makeNPC(scene, vx, Y, 490, { shirt: col, pants: 0x1e293b, hair: 0x0f172a, tag });
  });

  // Giant Bridge 2 (Playground -> Beach: VERY VERY BIGGEST BRIDGE IN THE GAME!)
  makeCableBridge(scene, tex, reg, 0, 515, 0, 735, 26, Y, true);
  partBox(scene, 140, 6.5, 48, tex.sandMat, 0, 2.25, 759, 0.25); reg.addWalkBox(0, 759, 140, 48, 5.5);
  partBox(scene, 140, 3.0, 28, tex.sandMat, 0, 1.0, 795, 0.25); reg.addWalkBox(0, 795, 140, 28, 2.5);
  partBox(scene, 8, 0.8, 36, tex.woodMat, 0, 2.4, 822, 0.1); reg.addWalkBox(0, 822, 8, 36, 2.8);
  makeLabel(scene, 'BEACH (Swim, Boats & Jet Skis)', 0, 15, 765, '#854d0e', '#fef9c3', 17);
  [-48, -22, 22, 48].forEach(px => makePalmTree(scene, px, 5.5, 750, 1.1));
  [[-32, 768, 0xef4444], [32, 768, 0x38bdf8]].forEach(([ux, uz, col]) => {
    partCyl(scene, 0.1, 0.1, 3.6, 0x78350f, ux, 7.3, uz, 8);
    const u = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.1, 8), new THREE.MeshStandardMaterial({ color: col }));
    u.position.set(ux, 9.2, uz); scene.add(u);
  });
  makeBoat(scene, -28, -1.6, 832, 0xf8fafc, 0.15);
  makeBoat(scene, 28, -1.6, 832, 0xdc2626, -0.15);
  makeJetSki(scene, -12, -1.5, 826, 0x38bdf8, 0.2);
  makeJetSki(scene, 12, -1.5, 826, 0xfacc15, -0.2);
  makeJetSki(scene, 0, -1.5, 845, 0x22c55e, 0);
}