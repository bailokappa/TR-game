import * as THREE from 'three';
import {
  partBox, partCyl, makeLabel, makeCableBridge, makeNPC,
  makeCherryTree, makePalmTree, makeBench, makeRoundBench, makeBoat, makeJetSki
} from './props.js';

export function buildHubAndSchool(scene, tex, reg) {
  const Y = 6.0;

  // ==================== 1. CLEAN ANIME SPAWN HUB (NO BLOCKING TREES/BENCHES) ====================
  partBox(scene, 76, 8, 76, tex.plazaMat, 0, Y - 4, 0, 0.25);
  reg.addWalkBox(0, 0, 76, 76, Y);
  partBox(scene, 70, 0.08, 0.5, 0xb91c1c, 0, Y + 0.03, 14, 0.02);
  partBox(scene, 70, 0.08, 0.5, 0xb91c1c, 0, Y + 0.03, -14, 0.02);
  partCyl(scene, 5.5, 5.5, 0.14, 0xe2e8f0, 0, Y + 0.07, 0, 32);
  makeLabel(scene, 'Welcome to Tokyo Warriors', 0, Y + 7.5, 0, '#0f172a', '#ef4444', 18);

  partBox(scene, 10, 4.4, 0.35, 0xe2e8f0, 0, Y + 3.6, -10, 0.1);
  reg.addSolid(0, Y + 3.6, -10, 10, 4.4, 0.35);
  makeLabel(scene, 'Events are not available now for this time', 0, Y + 3.6, -9.5, '#f8fafc', '#0f172a', 10.5);

  // Cherry Trees & Benches placed neatly in outer corners — 100% CLEAR of all 4 Bridge Entrances!
  makeCherryTree(scene, -32, Y, -12, 1.05, reg); makeCherryTree(scene, 32, Y, -12, 1.05, reg);
  makeCherryTree(scene, -32, Y, 12, 1.05, reg);  makeCherryTree(scene, 32, Y, 12, 1.05, reg);
  makeBench(scene, -16, Y, 33, Math.PI); makeBench(scene, 16, Y, 33, Math.PI);

  // Shop Keeper BEFORE Shop
  partBox(scene, 12, 6, 8, 0xdbeafe, -24, Y + 3, -24, 0.2); reg.addSolid(-24, Y + 3, -24, 12, 6, 8);
  partBox(scene, 12.6, 0.4, 8.6, 0xdc2626, -24, Y + 6.2, -24, 0.08);
  partBox(scene, 8, 1.3, 2, tex.woodMat, -24, Y + 0.65, -18.5, 0.08); reg.addSolid(-24, Y + 0.65, -18.5, 8, 1.3, 2);
  makeNPC(scene, -24, Y, -15, { shirt: 0xffffff, pants: 0x78350f, hair: 0x451a03, hat: 'straw', tag: 'Shop Keeper' });
  makeLabel(scene, 'SHOP', -24, Y + 8.5, -24, '#0f172a', '#facc15', 11);

  // Guild Requiter BEFORE Clans
  partBox(scene, 12, 6, 8, 0x1e293b, 24, Y + 3, -24, 0.2); reg.addSolid(24, Y + 3, -24, 12, 6, 8);
  partBox(scene, 12.6, 0.4, 8.6, 0xfacc15, 24, Y + 6.2, -24, 0.08);
  partBox(scene, 6.5, 0.35, 3, 0x94a3b8, 24, Y + 1.5, -18.5, 0.06); reg.addSolid(24, Y + 1.5, -18.5, 6.5, 0.35, 3);
  partBox(scene, 1.5, 0.9, 0.1, 0x38bdf8, 24, Y + 2.2, -19, 0.03, 0x38bdf8, 1.4);
  makeNPC(scene, 24, Y, -15, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, prop: 'cape', tag: 'Guild Requiter (Clans)' });
  makeLabel(scene, 'CLANS', 24, Y + 8.5, -24, '#fef08a', '#0f172a', 12);

  // Guide NPC BEFORE Guide Portal
  partBox(scene, 1.2, 8, 1.2, 0x334155, -29, Y + 4, 24, 0.12); reg.addSolid(-29, Y + 4, 24, 1.2, 8, 1.2);
  partBox(scene, 1.2, 8, 1.2, 0x334155, -19, Y + 4, 24, 0.12); reg.addSolid(-19, Y + 4, 24, 1.2, 8, 1.2);
  partBox(scene, 12, 1.1, 1.4, 0xb91c1c, -24, Y + 8.5, 24, 0.12);
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.25, 12, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.6 }));
  gRing.position.set(-24, Y + 4.2, 24); scene.add(gRing);
  makeNPC(scene, -24, Y, 17, { shirt: 0xf8fafc, pants: 0x1e3a8a, hair: 0x0f172a, coat: 0x2563eb, neon: 0x38bdf8, tag: 'Guide NPC', rotY: Math.PI });
  makeLabel(scene, 'GUIDE', -24, Y + 11, 24, '#0369a1', '#ffffff', 11);

  // PvP Arena Portal -> Teleports to Brahman Balcony overlooking the Fight!
  partCyl(scene, 6.8, 6.8, 0.25, 0xea580c, 24, Y + 0.12, 24, 32, 0xf97316, 1.3);
  reg.pvpPortal = { x: 24, z: 24, r: 6.2, target: new THREE.Vector3(120, Y + 0.2, -195) };
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xf97316, emissiveIntensity: 1.6 }));
    s.position.set(24 + (Math.random() - 0.5) * 8, Y + 0.6 + Math.random() * 5.5, 24 + (Math.random() - 0.5) * 8);
    scene.add(s); reg.pvpStars.push({ mesh: s, baseY: Y + 0.6 });
  }
  makeLabel(scene, 'PVP ARENA -> Brahman Ring', 24, Y + 9, 24, '#9a3412', '#fed7aa', 13);

  // ==================== 2. ENCLOSED 3-FLOOR OXFORD UNIVERSITY ====================
  makeCableBridge(scene, tex, reg, 0, -250, 0, -318, 22, Y, false);

  // Solid Stone Entrance Forecourt OUTSIDE the Gate (Fixes floating Clan Stall!)
  partBox(scene, 78, 8, 30, tex.plazaMat, 0, Y - 4, -333, 0.2);
  reg.addWalkBox(0, -333, 78, 30, Y);
  partBox(scene, 14, 5.5, 7, 0x1e293b, -20, Y + 2.75, -332, 0.15); reg.addSolid(-20, Y + 2.75, -332, 14, 5.5, 7);
  partBox(scene, 14.5, 0.4, 7.5, 0xdc2626, -20, Y + 5.7, -332, 0.06);
  makeNPC(scene, -20, Y, -327, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, prop: 'cape', tag: 'Guild Requiter (Clans)' });
  makeLabel(scene, 'CLANS STALL', -20, Y + 8, -332, '#0f172a', '#facc15', 11);

  const sz = -428; // Campus 160x160: z = [-508, -348]
  partBox(scene, 160, 8, 160, tex.grassMat, 0, Y - 4, sz, 0.25); reg.addWalkBox(0, sz, 160, 160, Y);
  partBox(scene, 24, 0.1, 152, tex.plazaMat, 0, Y + 0.05, sz, 0.02);

  // 17-Ft Cobblestone Wall Border
  const wallH = 12;
  partBox(scene, 70, wallH, 3, tex.cobbleMat, -45, Y + wallH / 2, sz + 78, 0.1); reg.addSolid(-45, Y + wallH / 2, sz + 78, 70, wallH, 3);
  partBox(scene, 70, wallH, 3, tex.cobbleMat, 45, Y + wallH / 2, sz + 78, 0.1);  reg.addSolid(45, Y + wallH / 2, sz + 78, 70, wallH, 3);
  partBox(scene, 160, wallH, 3, tex.cobbleMat, 0, Y + wallH / 2, sz - 78, 0.1);  reg.addSolid(0, Y + wallH / 2, sz - 78, 160, wallH, 3);
  partBox(scene, 3, wallH, 156, tex.cobbleMat, -78.5, Y + wallH / 2, sz, 0.1); reg.addSolid(-78.5, Y + wallH / 2, sz, 3, wallH, 156);
  partBox(scene, 3, wallH, 156, tex.cobbleMat, 78.5, Y + wallH / 2, sz, 0.1);  reg.addSolid(78.5, Y + wallH / 2, sz, 3, wallH, 156);
  partBox(scene, 24, 2, 6, tex.roofMat, 0, Y + 12.5, sz + 78, 0.1);

  // CLOSED IRL-STYLE CAFE BUILDING (Left Side Inside Gate: 4 Walls + Roof + Interior Counter & Tables + Smoking Area)
  const cx = -44, cz = sz + 56;
  partBox(scene, 32, 0.2, 24, tex.plazaMat, cx, Y + 0.08, cz, 0.04);
  partBox(scene, 32, 8, 1.2, tex.sandstoneMat, cx, Y + 4, cz + 11.4, 0.08); reg.addSolid(cx, Y + 4, cz + 11.4, 32, 8, 1.2); // Back wall
  partBox(scene, 32, 8, 1.2, tex.sandstoneMat, cx, Y + 4, cz - 11.4, 0.08); reg.addSolid(cx, Y + 4, cz - 11.4, 32, 8, 1.2); // North wall
  partBox(scene, 1.2, 8, 24, tex.sandstoneMat, cx - 15.4, Y + 4, cz, 0.08); reg.addSolid(cx - 15.4, Y + 4, cz, 1.2, 8, 24); // West wall
  // East wall facing path with wide 8-unit walk-in doorway!
  partBox(scene, 1.2, 8, 8, tex.glassMat, cx + 15.4, Y + 4, cz - 8, 0.05); reg.addSolid(cx + 15.4, Y + 4, cz - 8, 1.2, 8, 8);
  partBox(scene, 1.2, 8, 8, tex.glassMat, cx + 15.4, Y + 4, cz + 8, 0.05); reg.addSolid(cx + 15.4, Y + 4, cz + 8, 1.2, 8, 8);
  partBox(scene, 1.2, 2.2, 8, tex.sandstoneMat, cx + 15.4, Y + 6.9, cz, 0.05);
  partBox(scene, 34, 1.2, 26, tex.roofMat, cx, Y + 8.6, cz, 0.1); // Full Enclosed Cafe Roof!
  partBox(scene, 20, 1.3, 2.2, tex.woodMat, cx - 2, Y + 0.65, cz + 7.5, 0.06); reg.addSolid(cx - 2, Y + 0.65, cz + 7.5, 20, 1.3, 2.2);
  makeNPC(scene, cx - 2, Y, cz + 4.5, { shirt: 0xffffff, pants: 0x0f172a, hair: 0x0f172a, hat: 'chef', tag: 'Cafe Chef', rotY: Math.PI });
  [-10, -2, 6].forEach(tx => { partBox(scene, 3.0, 0.9, 3.0, tex.woodMat, cx + tx, Y + 0.45, cz - 3, 0.06); makeBench(scene, cx + tx, Y, cz - 6, 0); });
  makeLabel(scene, 'SCHOOL CAFE (Walk Inside)', cx, Y + 11.5, cz, '#78350f', '#fef08a', 13);

  // Sheltered Smoking Area in Corner
  partBox(scene, 8, 0.15, 8, 0x334155, -68, Y + 0.08, sz + 66, 0.05);
  makeBench(scene, -68, Y, sz + 67, 0); partCyl(scene, 0.4, 0.4, 1.2, 0x94a3b8, -65, Y + 0.6, sz + 65, 10);
  makeLabel(scene, 'SMOKING AREA', -68, Y + 4.5, sz + 66, '#1e293b', '#f87171', 9.5);

  // OXFORD UNIVERSITY: 4-WALL CLOSED DECORATED ROOMS + SIDE-BY-SIDE NON-CLIPPING STAIRS!
  const oxZ = sz - 24, f1Y = Y + 8, f2Y = Y + 16, roofY = Y + 24;
  // Outer Shell Walls (78w x 62d) with 14-unit central front entrance
  partBox(scene, 32, 24, 2, tex.sandstoneMat, -23, Y + 12, oxZ + 30, 0.1); reg.addSolid(-23, Y + 12, oxZ + 30, 32, 24, 2);
  partBox(scene, 32, 24, 2, tex.sandstoneMat, 23, Y + 12, oxZ + 30, 0.1);  reg.addSolid(23, Y + 12, oxZ + 30, 32, 24, 2);
  partBox(scene, 14, 15, 2, tex.sandstoneMat, 0, Y + 16.5, oxZ + 30, 0.1);
  partBox(scene, 78, 24, 2, tex.sandstoneMat, 0, Y + 12, oxZ - 30, 0.1);  reg.addSolid(0, Y + 12, oxZ - 30, 78, 24, 2);
  partBox(scene, 2, 24, 62, tex.sandstoneMat, -38, Y + 12, oxZ, 0.1);     reg.addSolid(-38, Y + 12, oxZ, 2, 24, 62);
  partBox(scene, 2, 24, 62, tex.sandstoneMat, 38, Y + 12, oxZ, 0.1);      reg.addSolid(38, Y + 12, oxZ, 2, 24, 62);
  partBox(scene, 80, 1.2, 64, tex.roofMat, 0, roofY + 0.6, oxZ, 0.1);

  partBox(scene, 12, 16, 12, tex.sandstoneMat, -32, roofY + 8, oxZ + 22, 0.1);
  partCyl(scene, 2.2, 2.2, 0.3, 0xfef9c3, -32, roofY + 12, oxZ + 28.1, 16, 0xfef08a, 1.0).rotation.x = Math.PI / 2;
  const spire = new THREE.Mesh(new THREE.ConeGeometry(8, 8, 4), tex.roofMat); spire.position.set(-32, roofY + 20, oxZ + 22); spire.rotation.y = Math.PI / 4; scene.add(spire);
  makeLabel(scene, 'OXFORD UNIVERSITY (TOKYO WARRIORS)', 0, roofY + 12, oxZ + 26, '#78350f', '#fef08a', 20);

  // Side-by-Side Atrium Floor Slabs with Exact Stairwell Cutouts (NO Head Clipping!)
  // Left & Right Wings (1F & 2F): x in [-37, -11] & [11, 37]
  [f1Y, f2Y].forEach(fy => {
    partBox(scene, 26, 0.6, 58, tex.woodSlatMat, -24, fy - 0.3, oxZ, 0.05); reg.addWalkBox(-24, oxZ, 26, 58, fy);
    partBox(scene, 26, 0.6, 58, tex.woodSlatMat, 24, fy - 0.3, oxZ, 0.05);  reg.addWalkBox(24, oxZ, 26, 58, fy);
    // Front & Back Center Landings (z: [oxZ+10, oxZ+29] and [oxZ-29, oxZ-10])
    partBox(scene, 22, 0.6, 20, tex.woodSlatMat, 0, fy - 0.3, oxZ + 20, 0.05); reg.addWalkBox(0, oxZ + 20, 22, 20, fy);
    partBox(scene, 22, 0.6, 20, tex.woodSlatMat, 0, fy - 0.3, oxZ - 20, 0.05); reg.addWalkBox(0, oxZ - 20, 22, 20, fy);
  });
  // Center Bridge Slab over Stair 2 on 1F (left of Stair 1 stays open!), and over Stair 1 on 2F (right of Stair 2 stays open!)
  partBox(scene, 11, 0.6, 20, tex.woodSlatMat, 5.5, f1Y - 0.3, oxZ, 0.05);  reg.addWalkBox(5.5, oxZ, 11, 20, f1Y);
  partBox(scene, 11, 0.6, 20, tex.woodSlatMat, -5.5, f2Y - 0.3, oxZ, 0.05); reg.addWalkBox(-5.5, oxZ, 11, 20, f2Y);

  // Twin Side-by-Side Straight Upward Luxury Staircases (Stair 1: x=-5.5, Stair 2: x=+5.5!)
  for (let s = 1; s <= 8; s++) {
    const szStep = oxZ + 10 - s * 2.3;
    const sy1 = Y + s;
    partBox(scene, 8.5, 1, 2.5, 0xfef3c7, -5.5, sy1 - 0.5, szStep, 0.04);
    partBox(scene, 4.5, 1.05, 2.55, 0xb91c1c, -5.5, sy1 - 0.48, szStep, 0.04);
    reg.addWalkBox(-5.5, szStep, 8.5, 2.7, sy1);

    const sy2 = f1Y + s;
    partBox(scene, 8.5, 1, 2.5, 0xfef3c7, 5.5, sy2 - 0.5, szStep, 0.04);
    partBox(scene, 4.5, 1.05, 2.55, 0xb91c1c, 5.5, sy2 - 0.48, szStep, 0.04);
    reg.addWalkBox(5.5, szStep, 8.5, 2.7, sy2);
  }
  makeLabel(scene, 'STAIR 1 (G -> 1F)', -5.5, Y + 5, oxZ + 6, '#7f1d1d', '#fde047', 10);
  makeLabel(scene, 'STAIR 2 (1F -> 2F)', 5.5, f1Y + 5, oxZ + 6, '#7f1d1d', '#fde047', 10);

  // Helper: Fully Enclosed 4-Wall Room with Doorway Facing Central Corridor + Interior Furniture & Whiteboards!
  function buildEnclosedRoom(rx, floorY, rz, rw, rd, doorFaceLeft, title, wbLines, isProjector = false) {
    const wh = 7.4, my = floorY + wh / 2;
    const doorX = doorFaceLeft ? rx - rw / 2 : rx + rw / 2;
    // Front & Back partition walls
    partBox(scene, rw, wh, 0.7, tex.sandstoneMat, rx, my, rz + rd / 2, 0.05); reg.addSolid(rx, my, rz + rd / 2, rw, wh, 0.7);
    partBox(scene, rw, wh, 0.7, tex.sandstoneMat, rx, my, rz - rd / 2, 0.05); reg.addSolid(rx, my, rz - rd / 2, rw, wh, 0.7);
    // Corridor wall with 6-unit walk-in doorway!
    const segD = (rd - 6) / 2;
    partBox(scene, 0.7, wh, segD, tex.sandstoneMat, doorX, my, rz - 3 - segD / 2, 0.05); reg.addSolid(doorX, my, rz - 3 - segD / 2, 0.7, wh, segD);
    partBox(scene, 0.7, wh, segD, tex.sandstoneMat, doorX, my, rz + 3 + segD / 2, 0.05); reg.addSolid(doorX, my, rz + 3 + segD / 2, 0.7, wh, segD);
    partBox(scene, 0.7, 2.0, 6, tex.sandstoneMat, doorX, floorY + wh - 1.0, rz, 0.05);
    makeLabel(scene, title, rx, floorY + 5.6, rz, '#1e293b', '#facc15', 10.5);

    if (isProjector) {
      // 1F Projector Room (Giant Trailer Screen + Cinema Benches)
      partBox(scene, 0.8, 4.8, 14, 0x0f172a, rx - rw / 2 + 2.5, floorY + 3.6, rz, 0.05);
      const scr = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.2, 13), new THREE.MeshBasicMaterial({ map: tex.signTex('GAME TRAILER', '#090d16', '#ef4444', 'TOKYO WARRIORS') }));
      scr.position.set(rx - rw / 2 + 3.0, floorY + 3.6, rz); scene.add(scr);
      [-2, 3].forEach(bx => makeBench(scene, rx + bx, floorY, rz, Math.PI / 2));
    } else {
      // Decorated Meeting / Office Room: Conference Table, Chairs, Benches & Whiteboard!
      partBox(scene, 8, 1.1, 3.6, tex.woodMat, rx, floorY + 0.55, rz, 0.06);
      [-2.5, 2.5].forEach(cxOff => {
        partBox(scene, 1.2, 0.8, 1.2, 0x1e293b, rx + cxOff, floorY + 0.4, rz + 2.6, 0.05);
        partBox(scene, 1.2, 0.8, 1.2, 0x1e293b, rx + cxOff, floorY + 0.4, rz - 2.6, 0.05);
      });
      makeBench(scene, rx, floorY, rz + rd / 2 - 2.2, Math.PI);
      // Whiteboard on the wall!
      const wb = new THREE.Mesh(new THREE.BoxGeometry(8, 3.4, 0.25), new THREE.MeshBasicMaterial({ map: tex.whiteboardTex(title, wbLines) }));
      wb.position.set(rx, floorY + 3.6, rz - rd / 2 + 0.6); scene.add(wb);
    }
  }

  // Ground Floor: 4 Closed & Decorated Offices
  buildEnclosedRoom(-24, Y, oxZ + 14, 24, 24, false, 'PRINCIPAL OFFICE', ['• Game Rules & Lore', '• Clan Leader Approvals']);
  buildEnclosedRoom(-24, Y, oxZ - 14, 24, 24, false, 'DISCIPLINE OFFICE', ['• Anti-Cheat & Reports', '• Fair PvP Rules']);
  buildEnclosedRoom(24, Y, oxZ + 14, 24, 24, true, 'VICE PRINCIPAL', ['• Daily Quest Board', '• Rank Promotions']);
  buildEnclosedRoom(24, Y, oxZ - 14, 24, 24, true, 'CLAN REGISTRY', ['• Create New Gang', '• Alliance Logs']);

  // 1st Floor: Closed Projector Room & Closed 3 Clans War Meeting Room
  buildEnclosedRoom(-24, f1Y, oxZ, 24, 46, false, '1F: PROJECTOR ROOM', [], true);
  buildEnclosedRoom(24, f1Y, oxZ, 24, 46, true, '1F: 3 CLANS WAR MEETING', ['• Clan Wars Schedule', '• Territory Subscriptions', '• Sub-Clan Slots']);

  // 2nd Floor: Closed Top 3 Clan Rooms (Tables, Chairs, Benches & Strategy Whiteboards!)
  buildEnclosedRoom(-24, f2Y, oxZ, 24, 46, false, '2F: BIGGEST CLAN ROOM', ['• #1 Gang Strategy', '• Boss Raid Schedule', '• Member Roster']);
  buildEnclosedRoom(24, f2Y, oxZ + 14, 24, 24, true, '2F: 2ND BIGGEST CLAN', ['• #2 Gang Planning', '• Turf Defense']);
  buildEnclosedRoom(24, f2Y, oxZ - 14, 24, 24, true, '2F: 3RD BIGGEST CLAN', ['• #3 Gang Planning', '• Ally Requests']);

  makeCherryTree(scene, -24, Y, sz + 64, 1.15, reg); makeCherryTree(scene, 24, Y, sz + 64, 1.15, reg);

  // ==================== 3. PLAYGROUND (ROUND BENCHES ON LAWNS!) & BEACH ====================
  makeCableBridge(scene, tex, reg, 0, 264, 0, 446, 24, Y, true);
  partBox(scene, 110, 8, 70, tex.grassMat, 0, Y - 4, 480, 0.25); reg.addWalkBox(0, 480, 110, 70, Y);
  partBox(scene, 18, 0.1, 70, tex.plazaMat, 0, Y + 0.05, 480, 0.02); // Clean wide open central walkway!
  makeLabel(scene, 'PLAYGROUND - SAFE ZONE', 0, Y + 12, 480, '#14532d', '#86efac', 18);

  // 4 Curved Round Park Benches neatly on the left & right grass lawns (zero blocking!)
  makeRoundBench(scene, -26, Y, 468, reg); makeRoundBench(scene, 26, Y, 468, reg);
  makeRoundBench(scene, -26, Y, 492, reg); makeRoundBench(scene, 26, Y, 492, reg);

  partBox(scene, 8, 4.8, 5, 0x3b0764, -40, Y + 2.4, 494, 0.15); reg.addSolid(-40, Y + 2.4, 494, 8, 4.8, 5);
  partBox(scene, 8.6, 0.7, 5.6, 0xa855f7, -40, Y + 5.1, 494, 0.1, 0xa855f7, 1.4);
  makeNPC(scene, -40, Y, 488, { shirt: 0x3b0764, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e1b4b, hat: 'wizard', prop: 'potions', neon: 0xa855f7, tag: 'Potions Seller', rotY: Math.PI });

  partBox(scene, 8, 4.8, 5, 0xf8fafc, 40, Y + 2.4, 494, 0.15); reg.addSolid(40, Y + 2.4, 494, 8, 4.8, 5);
  partBox(scene, 8.6, 0.7, 5.6, 0x0ea5e9, 40, Y + 5.1, 494, 0.1);
  makeNPC(scene, 40, Y, 488, { shirt: 0x0ea5e9, pants: 0x1e293b, hair: 0x0f172a, tag: 'Drinks & Soaps', rotY: Math.PI });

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