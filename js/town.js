import * as THREE from 'three';
import {
  partBox, partCyl, makeLabel, makeNPC, makeCherryTree, makeStreetLamp,
  makeVending, makeToroLantern, makeSamuraiTower, makeSkyscraper, makeDetailedHouse, makeMotorcycle
} from './props.js';

export function buildTowns(scene, tex, reg) {
  function townFoundation(cx, cz, title, tShirt, tCoat, mainFn) {
    partBox(scene, 86, 1.6, 78, tex.wetAsphaltMat, cx, 0, cz, 0.25);
    reg.addWalkBox(cx, cz, 86, 78, 0.8);
    // Zebra Crosswalk & Sidewalk Curbs + Manhole Covers
    for (let i = -4; i <= 4; i++) partBox(scene, 1.4, 0.06, 6.2, 0xf8fafc, cx + i * 3, 0.83, cz, 0.01);
    partCyl(scene, 1.1, 1.1, 0.06, 0x334155, cx - 10, 0.83, cz + 6, 12);
    makeLabel(scene, title, cx, 31, cz, '#0f172a', '#facc15', 19);

    // Left: Samurai Tower + Trader
    makeSamuraiTower(scene, tex, cx - 25, cz - 14, reg);
    makeNPC(scene, cx - 25, 0.8, cz + 4, { shirt: tShirt, pants: 0x0f172a, hair: 0x0f172a, coat: tCoat, tag: 'Town Trader' });
    makeStreetLamp(scene, cx - 11, 0.8, cz - 5);
    makeStreetLamp(scene, cx + 11, 0.8, cz + 5, Math.PI);
    makeVending(scene, cx - 11, 0.8, cz + 12, 0xdc2626);
    makeVending(scene, cx - 14, 0.8, cz + 12, 0x0284c7);

    // Right: Main Structure + 3 Detailed Exterior Skyscrapers
    mainFn(cx + 22, cz - 20);
    makeSkyscraper(scene, tex, cx + 26, cz + 12, 14, 17, 12, 0x334155, '渋谷109', '#38bdf8', reg);
    makeSkyscraper(scene, tex, cx + 4, cz - 20, 12, 14, 11, 0x475569, '東京卍', '#facc15', reg);
    makeSkyscraper(scene, tex, cx + 4, cz + 12, 12, 15, 11, 0x1e293b, 'CLUB', '#f472b6', reg);

    // 6 Detailed Exterior Houses spread out
    [[-30, 20], [-13, 27], [7, 29], [29, 29], [-9, -30], [34, -30]].forEach(([ox, oz], idx) => {
      makeDetailedHouse(scene, tex, cx + ox, cz + oz, idx % 2 ? 0xd6d3d1 : 0xe2e8f0, idx % 2 ? 0 : Math.PI, reg);
    });
  }

  // TOWN 1: SHIBUYA (Musashi Shrine)
  townFoundation(132, 0, 'Town 1: Shibuya', 0x16a34a, 0x0f172a, (mx, mz) => {
    partBox(scene, 17, 0.8, 17, tex.stoneMat, mx, 1.2, mz, 0.08); reg.addWalkBox(mx, mz, 17, 17, 1.6);
    partBox(scene, 14, 0.8, 14, tex.stoneMat, mx, 2.0, mz - 1, 0.08); reg.addWalkBox(mx, mz - 1, 14, 14, 2.4);
    partBox(scene, 12, 7, 9, tex.woodMat, mx, 5.9, mz - 3, 0.12); reg.addSolid(mx, 5.9, mz - 3, 12, 7, 9);
    partBox(scene, 15, 1.4, 11.5, tex.roofMat, mx, 10.0, mz - 3, 0.08);
    // Red Torii Gate + Stone Toro Lanterns
    partCyl(scene, 0.55, 0.65, 8.8, 0xdc2626, mx - 4.2, 5.2, mz + 9.5, 12);
    partCyl(scene, 0.55, 0.65, 8.8, 0xdc2626, mx + 4.2, 5.2, mz + 9.5, 12);
    partBox(scene, 12.2, 0.95, 1.3, 0xdc2626, mx, 9.6, mz + 9.5, 0.1);
    partBox(scene, 10.0, 0.6, 0.9, 0xdc2626, mx, 8.0, mz + 9.5, 0.08);
    makeToroLantern(scene, mx - 6.8, 0.8, mz + 10);
    makeToroLantern(scene, mx + 6.8, 0.8, mz + 10);
    makeCherryTree(scene, mx - 10, 0.8, mz + 5, 1.0);
    makeLabel(scene, 'Musashi Shrine', mx, 14.5, mz, '#7f1d1d', '#fef08a', 13);
  });
  reg.makeBridge(25, 0, 91, 0);

  // TOWN 2: ROPPONGI (Valhalla Warehouse)
  townFoundation(-132, 0, 'Town 2: Roppongi', 0x9333ea, 0xf8fafc, (mx, mz) => {
    partBox(scene, 20, 10.5, 15, tex.corrugatedMat, mx, 6.0, mz, 0.12); reg.addSolid(mx, 6.0, mz, 20, 10.5, 15);
    partBox(scene, 21, 1.2, 16, 0x1e293b, mx, 11.8, mz, 0.08);
    const valSign = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 0.3), new THREE.MeshBasicMaterial({ map: tex.signTex('VALHALLA', '#0f172a', '#f8fafc', 'ROPPONGI YARD') }));
    valSign.position.set(mx, 9.0, mz + 7.7); scene.add(valSign);
    partBox(scene, 6, 2.8, 2.6, 0xb91c1c, mx - 12, 2.2, mz + 6, 0.08); reg.addSolid(mx - 12, 2.2, mz + 6, 6, 2.8, 2.6);
    makeMotorcycle(scene, mx + 5, 0.8, mz + 10, 0xf8fafc, 0.5);
    makeLabel(scene, 'Valhalla Warehouse', mx, 15.2, mz, '#0f172a', '#f8fafc', 13);
  });
  reg.makeBridge(-25, 0, -91, 0);

  // TOWN 3: YOKOHAMA (Red Brick Warehouse + Animated Ferris Wheel)
  townFoundation(0, -132, 'Town 3: Yokohama', 0xea580c, 0x991b1b, (mx, mz) => {
    partBox(scene, 22, 10, 12, tex.brickMat, mx, 5.8, mz, 0.12); reg.addSolid(mx, 5.8, mz, 22, 10, 12);
    partBox(scene, 23, 1.8, 13, tex.roofMat, mx, 11.5, mz, 0.08);
    // Ferris Wheel with Spokes
    const fwGroup = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.45, 10, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.7 }));
    fwGroup.add(rim);
    for (let a = 0; a < 8; a++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 19, 6), new THREE.MeshStandardMaterial({ color: 0xcbd5e1 }));
      sp.rotation.z = (a / 8) * Math.PI; fwGroup.add(sp);
    }
    fwGroup.position.set(mx + 15, 14, mz - 4); scene.add(fwGroup);
    reg.ferrisWheel = fwGroup;
    partCyl(scene, 0.5, 0.8, 14, 0x475569, mx + 15, 7, mz - 4, 8);
    makeLabel(scene, 'Yokohama Red Brick', mx, 15.5, mz, '#7f1d1d', '#fde047', 13);
  });
  reg.makeBridge(0, -25, 0, -95);
}