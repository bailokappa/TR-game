import * as THREE from 'three';
import {
  partBox, partCyl, makeLabel, makeCableBridge, makeNPC, makeCherryTree, makeStreetLamp,
  makeVending, makeToroLantern, makeSamuraiTower, makeSkyscraper, makeDetailedHouse, makeMotorcycle
} from './props.js';

export function buildTowns(scene, tex, reg) {
  const Y = 6.0;

  function townBase(cx, cz, title, tShirt, tCoat, mainFn) {
    partBox(scene, 140, 8, 130, tex.wetAsphaltMat, cx, Y - 4, cz, 0.25);
    reg.addWalkBox(cx, cz, 140, 130, Y);
    for (let i = -5; i <= 5; i++) partBox(scene, 1.8, 0.06, 8, 0xf8fafc, cx + i * 4, Y + 0.04, cz, 0.01);
    makeLabel(scene, title, cx, Y + 32, cz, '#0f172a', '#facc15', 22);

    makeSamuraiTower(scene, tex, cx - 44, Y, cz - 28, reg);
    makeNPC(scene, cx - 44, Y, cz - 8, { shirt: tShirt, pants: 0x0f172a, hair: 0x0f172a, coat: tCoat, tag: 'Town Trader' });
    makeStreetLamp(scene, cx - 18, Y, cz - 10);
    makeStreetLamp(scene, cx + 18, Y, cz + 10, Math.PI);
    makeVending(scene, cx - 18, Y, cz + 16, 0xdc2626);

    mainFn(cx + 34, cz - 34);

    // 3 Detailed Skyscrapers + 6 Detailed Small Houses (spacious streets for grinding NPCs!)
    makeSkyscraper(scene, tex, cx + 44, Y, cz + 30, 16, 20, 14, 0x334155, '渋谷109', '#38bdf8', reg);
    makeSkyscraper(scene, tex, cx + 8, Y, cz - 36, 14, 16, 13, 0x475569, 'TOKYO', '#facc15', reg);
    makeSkyscraper(scene, tex, cx + 8, Y, cz + 30, 14, 18, 13, 0x1e293b, 'CLUB', '#ef4444', reg);

    [[-50, 36], [-22, 46], [10, 50], [46, 50], [-18, -48], [52, -48]].forEach(([ox, oz], idx) => {
      makeDetailedHouse(scene, tex, cx + ox, Y, cz + oz, idx % 2 ? 0xd6d3d1 : 0xe2e8f0, idx % 2 ? 0 : Math.PI, reg);
    });
  }

  // TOWN 1: SHIBUYA (Musashi Shrine + MIKEY'S APARTMENT BOSS!)
  townBase(185, 0, 'Town 1: Shibuya (Mikey Boss)', 0x16a34a, 0x0f172a, (mx, mz) => {
    partBox(scene, 17, 0.8, 17, tex.cobbleMat, mx, Y + 0.4, mz, 0.08); reg.addWalkBox(mx, mz, 17, 17, Y + 0.8);
    partBox(scene, 12, 7, 9, tex.woodMat, mx, Y + 4.3, mz - 3, 0.12); reg.addSolid(mx, Y + 4.3, mz - 3, 12, 7, 9);
    partBox(scene, 15, 1.4, 11.5, tex.roofMat, mx, Y + 8.4, mz - 3, 0.08);
    partCyl(scene, 0.55, 0.65, 8.8, 0xdc2626, mx - 4.2, Y + 4.4, mz + 9.5, 12);
    partCyl(scene, 0.55, 0.65, 8.8, 0xdc2626, mx + 4.2, Y + 4.4, mz + 9.5, 12);
    partBox(scene, 12.2, 0.95, 1.3, 0xdc2626, mx, Y + 8.8, mz + 9.5, 0.1);
    makeToroLantern(scene, mx - 6.8, Y, mz + 10); makeToroLantern(scene, mx + 6.8, Y, mz + 10);
    makeCherryTree(scene, mx - 10, Y, mz + 5, 1.0, reg);
    makeLabel(scene, 'Musashi Shrine', mx, Y + 13, mz, '#7f1d1d', '#fef08a', 13);

    // Moved here from Marketplace: MIKEY'S APARTMENT (Concrete/Wood + Warm Clear Dome)
    const ax = 152, az = 12;
    partBox(scene, 18, 16, 15, 0xd6d3d1, ax, Y + 8, az, 0.2); reg.addSolid(ax, Y + 8, az, 18, 16, 15);
    [5, 10, 14.5].forEach(by => partBox(scene, 19.2, 0.6, 16.2, 0x78350f, ax, Y + by, az, 0.06));
    const mkDome = new THREE.Mesh(new THREE.SphereGeometry(8.2, 22, 22), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, roughness: 0.06, transparent: true, opacity: 0.8, emissive: 0xf59e0b, emissiveIntensity: 0.6 }));
    mkDome.position.set(ax, Y + 21, az); scene.add(mkDome);
    makeMotorcycle(scene, ax - 10, Y, az + 11, 0x0f172a, 0.4, false);
    makeNPC(scene, ax, Y, az + 11, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0xfde047, coat: 0x1e293b, tag: 'BOSS: Mikey (Town 1)' });
    makeLabel(scene, "MIKEY'S APARTMENT (BOSS)", ax, Y + 32, az, '#0f172a', '#fde047', 14);
  });
  makeCableBridge(scene, tex, reg, 38, 0, 115, 0, 18, Y, false);

  // TOWN 2: ROPPONGI (Valhalla Warehouse + IZANA KUROKAWA BOSS!)
  townBase(-185, 0, 'Town 2: Roppongi (Izana Boss)', 0x9333ea, 0xf8fafc, (mx, mz) => {
    partBox(scene, 20, 10.5, 15, tex.corrugatedMat, mx, Y + 5.2, mz, 0.12); reg.addSolid(mx, Y + 5.2, mz, 20, 10.5, 15);
    partBox(scene, 21, 1.2, 16, 0x1e293b, mx, Y + 11, mz, 0.08);
    makeMotorcycle(scene, mx + 5, Y, mz + 10, 0xf8fafc, 0.5);
    makeLabel(scene, 'Valhalla Warehouse', mx, Y + 14.5, mz, '#0f172a', '#f8fafc', 13);

    // Moved here from Marketplace: IZANA KUROKAWA TOWER (Obsidian + Red Halo + Dark Glass Dome)
    const ix = -152, iz = 12;
    partBox(scene, 16, 22, 16, 0x090d16, ix, Y + 11, iz, 0.2); reg.addSolid(ix, Y + 11, iz, 16, 22, 16);
    partBox(scene, 16.8, 1.0, 16.8, 0xdc2626, ix, Y + 22, iz, 0.08, 0xdc2626, 1.6);
    const izDome = new THREE.Mesh(new THREE.SphereGeometry(8.8, 22, 22), new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.08, clearcoat: 1.0, emissive: 0x7f1d1d, emissiveIntensity: 0.4 }));
    izDome.position.set(ix, Y + 27, iz); scene.add(izDome);
    makeNPC(scene, ix, Y, iz + 11, { shirt: 0xdc2626, pants: 0x0f172a, hair: 0xf8fafc, coat: 0x991b1b, tag: 'BOSS: Izana Kurokawa' });
    makeLabel(scene, 'IZANA TOWER (BOSS)', ix, Y + 38, iz, '#450a0a', '#fca5a5', 14);
  });
  makeCableBridge(scene, tex, reg, -38, 0, -115, 0, 18, Y, false);

  // TOWN 3: YOKOHAMA + BRAHMAN'S UNDERGROUND FIGHTING RING (ON RIGHT SIDE!)
  townBase(0, -185, 'Town 3: Yokohama', 0xea580c, 0x991b1b, (mx, mz) => {
    partBox(scene, 22, 10, 12, tex.brickMat, mx, Y + 5, mz, 0.12); reg.addSolid(mx, Y + 5, mz, 22, 10, 12);
    partBox(scene, 23, 1.8, 13, tex.roofMat, mx, Y + 10.8, mz, 0.08);
    const fwGroup = new THREE.Group();
    fwGroup.add(new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.45, 10, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.4 })));
    for (let a = 0; a < 8; a++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 19, 6), new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }));
      sp.rotation.z = (a / 8) * Math.PI; fwGroup.add(sp);
    }
    fwGroup.position.set(mx + 15, Y + 13, mz - 4); scene.add(fwGroup); reg.ferrisWheel = fwGroup;
    partCyl(scene, 0.5, 0.8, 13, 0x475569, mx + 15, Y + 6.5, mz - 4, 8);
    makeLabel(scene, 'Yokohama Red Brick', mx, Y + 15, mz, '#7f1d1d', '#fde047', 13);
  });
  makeCableBridge(scene, tex, reg, 0, -38, 0, -120, 18, Y, false);

  // BRAHMAN'S UNDERGROUND FIGHTING RING (Connected to Right Side of Town 3 at x = 165, z = -230!)
  makeCableBridge(scene, tex, reg, 70, -195, 122, -195, 18, Y, false);
  const bx = 165, bz = -225;
  partCyl(scene, 48, 48, 2.0, 0x1e293b, bx, -1.0, bz, 36); reg.addWalkCyl(bx, bz, 48, 0.0); // Sunken Pit Floor (Y=0)
  partCyl(scene, 24, 24, 0.2, 0xd6b47c, bx, 0.1, bz, 32); // Sand Fighting Circle
  // Stepped Spectator Tiers + Wide Walkable Ramp from Bridge (Y=6 down to Y=0!)
  partBox(scene, 22, 1.5, 36, tex.cobbleMat, bx - 32, Y - 0.75, bz + 30, 0.1); reg.addWalkBox(bx - 32, bz + 30, 22, 36, Y);
  for (let s = 1; s <= 6; s++) {
    const sy = Y - s;
    const szStep = bz + 12 - s * 2.5;
    partBox(scene, 12, 1.0, 2.8, 0x475569, bx - 32, sy - 0.5, szStep, 0.04);
    reg.addWalkBox(bx - 32, szStep, 12, 3.0, sy);
  }
  // Tiered Underground Bleachers & Overhead Spotlight Ring
  [44, 38, 32].forEach((rad, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 1.6, 8, 32), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x334155 : 0x0f172a }));
    ring.rotation.x = Math.PI / 2; ring.position.set(bx, 6 - i * 2, bz); scene.add(ring);
  });
  const spotRing = new THREE.Mesh(new THREE.TorusGeometry(24, 0.45, 10, 32), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.5 }));
  spotRing.rotation.x = Math.PI / 2; spotRing.position.set(bx, 18, bz); scene.add(spotRing);
  makeNPC(scene, bx - 6, 0.2, bz, { shirt: 0x0f172a, pants: 0x7f1d1d, hair: 0x0f172a, tag: 'Brahman Fighter' });
  makeNPC(scene, bx + 6, 0.2, bz, { shirt: 0xf8fafc, pants: 0x0f172a, hair: 0xfde047, coat: 0x1e293b, tag: 'PvP Opponent' });
  makeLabel(scene, "BRAHMAN'S UNDERGROUND FIGHTING RING (PvP)", bx, 24, bz, '#450a0a', '#facc15', 18);
  // Return Pad inside Ring -> Back to Spawn
  partCyl(scene, 4.2, 4.2, 0.2, 0x38bdf8, bx - 22, 0.15, bz, 24, 0x38bdf8, 1.4);
  reg.returnPortal = { x: bx - 22, z: bz, r: 4.0, target: new THREE.Vector3(0, Y + 0.2, 0) };
  makeLabel(scene, 'RETURN TO SPAWN', bx - 22, 4.5, bz, '#0369a1', '#ffffff', 10);
}