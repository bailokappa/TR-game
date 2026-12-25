import * as THREE from 'three';
import {
  partBox, partCyl, makeLabel, makeCableBridge, makeNPC, makeCherryTree, makeStreetLamp,
  makeVending, makeToroLantern, makeSamuraiTower, makeSkyscraper, makeDetailedHouse, makeMotorcycle
} from './props.js';

export function buildTowns(scene, tex, reg) {
  const Y = 6.0;

  function townBase(cx, cz, title, traderOpts, straightBossX = false, mainFn) {
    partBox(scene, 140, 8, 130, tex.wetAsphaltMat, cx, Y - 4, cz, 0.25); reg.addWalkBox(cx, cz, 140, 130, Y);
    // Clean Straight Central Boulevard aligned directly with Bridge!
    if (straightBossX) {
      partBox(scene, 136, 0.08, 22, 0x334155, cx, Y + 0.04, cz, 0.02);
      partBox(scene, 130, 0.1, 0.5, 0xeab308, cx, Y + 0.08, cz, 0.01);
    } else {
      for (let i = -5; i <= 5; i++) partBox(scene, 1.8, 0.06, 8, 0xf8fafc, cx + i * 4, Y + 0.04, cz, 0.01);
    }
    makeLabel(scene, title, cx, Y + 32, cz, '#0f172a', '#facc15', 22);

    const signDir = cx > 0 ? 1 : -1;
    makeSamuraiTower(scene, tex, cx - signDir * 35, Y, cz + 40, reg);
    makeNPC(scene, cx - signDir * 35, Y, cz + 22, traderOpts);
    makeStreetLamp(scene, cx - 18, Y, cz - 13); makeStreetLamp(scene, cx + 18, Y, cz + 13, Math.PI);
    makeVending(scene, cx - 12, Y, cz + 16, 0xdc2626);

    mainFn(cx, cz);
    makeSkyscraper(scene, tex, cx + signDir * 44, Y, cz + 44, 16, 20, 14, 0x334155, '渋谷109', '#38bdf8', reg);
    makeSkyscraper(scene, tex, cx - signDir * 42, Y, cz - 44, 14, 16, 13, 0x475569, 'TOKYO', '#facc15', reg);
    makeSkyscraper(scene, tex, cx + signDir * 12, Y, cz + 44, 14, 18, 13, 0x1e293b, 'CLUB', '#ef4444', reg);

    [[-52, -26], [-18, -50], [18, 50], [52, -26], [-14, 52], [48, 26]].forEach(([ox, oz], idx) => {
      if (straightBossX && Math.abs(oz) < 22) return; // Never block the straight central avenue!
      makeDetailedHouse(scene, tex, cx + ox, Y, cz + oz, idx % 2 ? 0xd6d3d1 : 0xe2e8f0, idx % 2 ? 0 : Math.PI, reg);
    });
  }

  // TOWN 1: SHIBUYA (Straight Road from Bridge directly to Mikey's Apartment!)
  townBase(185, 0, 'Town 1: Shibuya (Mikey Boss)',
    { shirt: 0x991b1b, pants: 0x451a03, hair: 0x1e1b18, coat: 0x7f1d1d, hat: 'kasa', prop: 'sack', tag: 'Trader 1', rotY: Math.PI },
    true, (cx, cz) => {
      // Musashi Shrine cleanly on North side (z = -44)
      const mx = cx, mz = cz - 44;
      partBox(scene, 17, 0.8, 17, tex.cobbleMat, mx, Y + 0.4, mz, 0.08); reg.addWalkBox(mx, mz, 17, 17, Y + 0.8);
      partBox(scene, 12, 7, 9, tex.woodMat, mx, Y + 4.3, mz - 3, 0.12); reg.addSolid(mx, Y + 4.3, mz - 3, 12, 7, 9);
      partBox(scene, 15, 1.4, 11.5, tex.roofMat, mx, Y + 8.4, mz - 3, 0.08);
      partCyl(scene, 0.55, 0.65, 8.8, 0xdc2626, mx - 4.2, Y + 4.4, mz + 9.5, 12);
      partCyl(scene, 0.55, 0.65, 8.8, 0xdc2626, mx + 4.2, Y + 4.4, mz + 9.5, 12);
      partBox(scene, 12.2, 0.95, 1.3, 0xdc2626, mx, Y + 8.8, mz + 9.5, 0.1);
      makeToroLantern(scene, mx - 6.8, Y, mz + 10); makeToroLantern(scene, mx + 6.8, Y, mz + 10);
      makeCherryTree(scene, mx - 12, Y, mz + 5, 1.0, reg);
      makeNPC(scene, mx, Y, mz + 14, { shirt: 0xd6b47c, pants: 0x78350f, hair: 0x451a03, coat: 0xa16207, hat: 'kasa', tag: 'Shrine Monk' });
      makeLabel(scene, 'Musashi Shrine', mx, Y + 13, mz, '#7f1d1d', '#fef08a', 13);

      // MIKEY'S APARTMENT DEAD-STRAIGHT AT END OF BRIDGE BOULEVARD (x = 236, z = 0)!
      const ax = 236, az = 0;
      partBox(scene, 18, 16, 18, 0xd6d3d1, ax, Y + 8, az, 0.2); reg.addSolid(ax, Y + 8, az, 18, 16, 18);
      [5, 10, 14.5].forEach(by => partBox(scene, 19.2, 0.6, 19.2, 0x78350f, ax, Y + by, az, 0.06));
      const mkDome = new THREE.Mesh(new THREE.SphereGeometry(8.5, 22, 22), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, roughness: 0.08, transparent: true, opacity: 0.8, emissive: 0xf59e0b, emissiveIntensity: 0.6 }));
      mkDome.position.set(ax, Y + 21, az); scene.add(mkDome);
      makeMotorcycle(scene, ax - 13, Y, az + 6, 0x0f172a, 0.3, false);
      makeNPC(scene, ax - 12, Y, az, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0xfde047, coat: 0x1e293b, tag: 'BOSS: Mikey (Town 1)', rotY: -Math.PI / 2 });
      makeLabel(scene, "MIKEY'S APARTMENT (BOSS)", ax, Y + 32, az, '#0f172a', '#fde047', 14);
    });
  makeCableBridge(scene, tex, reg, 38, 0, 115, 0, 22, Y, false);

  // TOWN 2: ROPPONGI (EXACT MIRROR SYMMETRY OF TOWN 1 — Straight Road directly to Izana Tower!)
  townBase(-185, 0, 'Town 2: Roppongi (Izana Boss)',
    { shirt: 0x14532d, pants: 0x0f172a, hair: 0x0f172a, coat: 0x166534, hat: 'hood', neon: 0xfacc15, tag: 'Trader 2', rotY: Math.PI },
    true, (cx, cz) => {
      // Valhalla Warehouse cleanly on North side (z = -44)
      const mx = cx, mz = cz - 44;
      partBox(scene, 20, 10.5, 15, tex.corrugatedMat, mx, Y + 5.2, mz, 0.12); reg.addSolid(mx, Y + 5.2, mz, 20, 10.5, 15);
      partBox(scene, 21, 1.2, 16, 0x1e293b, mx, Y + 11, mz, 0.08);
      makeMotorcycle(scene, mx + 5, Y, mz + 10, 0xf8fafc, 0.5);
      makeLabel(scene, 'Valhalla Warehouse', mx, Y + 14.5, mz, '#0f172a', '#f8fafc', 13);

      // IZANA TOWER DEAD-STRAIGHT AT END OF BRIDGE BOULEVARD (x = -236, z = 0) — Symmetrical to Mikey!
      const ix = -236, iz = 0;
      partBox(scene, 18, 22, 18, 0x090d16, ix, Y + 11, iz, 0.2); reg.addSolid(ix, Y + 11, iz, 18, 22, 18);
      partBox(scene, 18.8, 1.0, 18.8, 0xdc2626, ix, Y + 22, iz, 0.08, 0xdc2626, 1.6);
      const izDome = new THREE.Mesh(new THREE.SphereGeometry(8.8, 22, 22), new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.08, clearcoat: 1.0, emissive: 0x7f1d1d, emissiveIntensity: 0.45 }));
      izDome.position.set(ix, Y + 27, iz); scene.add(izDome);
      makeNPC(scene, ix + 12, Y, iz, { shirt: 0xdc2626, pants: 0x0f172a, hair: 0xf8fafc, coat: 0x991b1b, tag: 'BOSS: Izana Kurokawa', rotY: Math.PI / 2 });
      makeLabel(scene, 'IZANA TOWER (BOSS)', ix, Y + 38, iz, '#450a0a', '#fca5a5', 14);
    });
  makeCableBridge(scene, tex, reg, -38, 0, -115, 0, 22, Y, false);

  // TOWN 3: YOKOHAMA + BRAHMAN'S UNDERGROUND FIGHTING RING (SIDE STAIRS UP TO SPECTATOR VIEW!)
  townBase(0, -185, 'Town 3: Yokohama',
    { shirt: 0x1e1b4b, pants: 0x0f172a, hair: 0x0f172a, coat: 0x4c1d95, hat: 'monocle', prop: 'sack', neon: 0xfacc15, tag: 'Trader 3' },
    false, (cx, cz) => {
      const mx = cx + 34, mz = cz - 34;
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
  makeCableBridge(scene, tex, reg, 0, -38, 0, -120, 20, Y, false);

  // BRAHMAN RING ENTRY: Open Viewing Platform + TWO SIDE STAIRS GOING UP TO VIEW THE FIGHT + Center Stairs DOWN!
  makeCableBridge(scene, tex, reg, 70, -195, 106, -195, 20, Y, false);
  const bx = 178, bz = -195;
  // Wide Open Arrival Gallery (x: [106, 136], Y=6) — Zero blocking black torus rings!
  partBox(scene, 30, 8, 56, tex.cobbleMat, 121, Y - 4, bz, 0.15); reg.addWalkBox(121, bz, 30, 56, Y);
  // Two Side Stairs Going UP (Y=6 -> Y=11) onto Raised Spectator Decks (z = bz-22 & bz+22)
  [bz - 22, bz + 22].forEach(szSide => {
    for (let s = 1; s <= 5; s++) {
      partBox(scene, 3.2, 1, 10, 0x64748b, 114 + s * 3, Y + s - 0.5, szSide, 0.04);
      reg.addWalkBox(114 + s * 3, szSide, 3.4, 10, Y + s);
    }
    partBox(scene, 14, 1.2, 12, tex.cobbleMat, 137, Y + 5 - 0.6, szSide, 0.08);
    reg.addWalkBox(137, szSide, 14, 12, Y + 5);
  });
  makeLabel(scene, 'SIDE STAIRS UP (Watch the Fight!)', 125, Y + 8, bz - 22, '#7f1d1d', '#fde047', 12);

  // Center Wide Steps Going DOWN (Y=6 -> Y=0) straight into the Sand Pit!
  for (let s = 1; s <= 6; s++) {
    partBox(scene, 3.2, 1, 16, 0x475569, 134 + s * 3, Y - s - 0.5, bz, 0.04);
    reg.addWalkBox(134 + s * 3, bz, 3.4, 16, Y - s);
  }
  partCyl(scene, 48, 48, 2.0, 0x1e293b, bx, -1.0, bz, 36); reg.addWalkCyl(bx, bz, 48, 0.0);
  partCyl(scene, 24, 24, 0.2, 0xd6b47c, bx, 0.1, bz, 32);
  // Open-ended Bleacher Arcs (cut open on West bridge side so entry is completely clear!)
  [44, 38, 32].forEach((rad, i) => {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(rad, 1.4, 8, 28, Math.PI * 1.45), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x334155 : 0x0f172a }));
    arc.rotation.x = Math.PI / 2; arc.rotation.z = -Math.PI * 0.72; arc.position.set(bx, 5.5 - i * 1.8, bz); scene.add(arc);
  });
  const spotRing = new THREE.Mesh(new THREE.TorusGeometry(24, 0.45, 10, 32), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.5 }));
  spotRing.rotation.x = Math.PI / 2; spotRing.position.set(bx, 18, bz); scene.add(spotRing);
  makeNPC(scene, bx - 6, 0.2, bz, { shirt: 0x0f172a, pants: 0x7f1d1d, hair: 0x0f172a, tag: 'Brahman Fighter' });
  makeNPC(scene, bx + 6, 0.2, bz, { shirt: 0xf8fafc, pants: 0x0f172a, hair: 0xfde047, coat: 0x1e293b, tag: 'PvP Opponent' });
  makeLabel(scene, "BRAHMAN'S UNDERGROUND FIGHTING RING (PvP)", bx, 24, bz, '#450a0a', '#facc15', 18);
  partCyl(scene, 4.2, 4.2, 0.2, 0x38bdf8, bx - 22, 0.15, bz, 24, 0x38bdf8, 1.4);
  reg.returnPortal = { x: bx - 22, z: bz, r: 4.0, target: new THREE.Vector3(0, Y + 0.2, 0) };
  makeLabel(scene, 'RETURN TO SPAWN', bx - 22, 4.5, bz, '#0369a1', '#ffffff', 10);
}