import * as THREE from 'three';
import { partBox, makeLabel, makeCableBridge, makeNPC, makeMotorcycle, makeHorse, makeStreetLamp } from './props.js';

export function buildMarketplace(scene, tex, reg) {
  const Y = 6.0;
  makeCableBridge(scene, tex, reg, 0, 38, 0, 120, 20, Y, false);
  partBox(scene, 96, 8, 145, tex.wetAsphaltMat, 0, Y - 4, 192, 0.25); reg.addWalkBox(0, 192, 96, 145, Y);
  makeLabel(scene, 'MARKETPLACE', 0, Y + 16, 130, '#0f172a', '#facc15', 18);
  makeStreetLamp(scene, -24, Y, 138); makeStreetLamp(scene, 24, Y, 138, Math.PI);

  // Cool Guy (Donate Robux) at Marketplace Entrance Corner
  makeNPC(scene, -36, Y, 134, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, shades: true, prop: 'chain', tag: 'Cool Guy (Donate Robux)' });

  // S.S MOTORS / D&D MOTORCYCLE SHOP + Bikes Seller standing BEFORE the shop!
  const bx = -28, bz = 172;
  partBox(scene, 26, 0.5, 24, tex.plazaMat, bx, Y + 0.25, bz, 0.05);
  partBox(scene, 1.5, 13, 24, tex.woodSlatMat, bx - 12.2, Y + 6.5, bz, 0.08); reg.addSolid(bx - 12.2, Y + 6.5, bz, 1.5, 13, 24);
  partBox(scene, 26, 13, 1.5, 0x334155, bx, Y + 6.5, bz - 11.2, 0.08);
  partBox(scene, 26, 13, 1.5, 0x334155, bx, Y + 6.5, bz + 11.2, 0.08);
  partBox(scene, 26, 0.6, 24, 0x1e293b, bx, Y + 6.5, bz, 0.05);
  partBox(scene, 26.5, 0.8, 24.5, 0x0f172a, bx, Y + 13.4, bz, 0.08);
  partBox(scene, 1.0, 13, 1.0, 0x94a3b8, bx + 12.5, Y + 6.5, bz - 11, 0.06);
  partBox(scene, 1.0, 13, 1.0, 0x94a3b8, bx + 12.5, Y + 6.5, bz + 11, 0.06);
  const ssSign = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.8, 16), new THREE.MeshBasicMaterial({ map: tex.signTex('S.S MOTORS', '#0f172a', '#ef4444', 'D&D MOTORCYCLE SHOP') }));
  ssSign.position.set(bx + 13.1, Y + 8.0, bz); scene.add(ssSign);
  [0x0f172a, 0xea580c, 0x1e3a8a, 0xf8fafc, 0xdc2626].forEach((c, i) => {
    partBox(scene, 3.8, 0.45, 2.2, 0x475569, bx + 2, Y + 0.45, bz - 8 + i * 4.0, 0.05);
    makeMotorcycle(scene, bx + 2, Y + 0.65, bz - 8 + i * 4.0, c, Math.PI / 2, i === 3);
  });
  makeNPC(scene, bx + 15, Y, bz, { shirt: 0x0f172a, pants: 0x1e293b, hair: 0x0f172a, coat: 0x1e293b, shades: true, tag: 'Bikes Seller', rotY: Math.PI / 2 });

  // HORSES SHOP + Cowboy standing BEFORE the shop!
  const hx = -28, hz = 228;
  partBox(scene, 24, 12, 1.5, tex.woodMat, hx - 11.2, Y + 6, hz, 0.08); reg.addSolid(hx - 11.2, Y + 6, hz, 1.5, 12, 22);
  partBox(scene, 24, 0.6, 22, 0x78350f, hx, Y + 6.2, hz, 0.06);
  partBox(scene, 24.5, 0.8, 22.5, 0x451a03, hx, Y + 12.4, hz, 0.08);
  partBox(scene, 0.5, 11, 8, tex.glassMat, hx + 11.5, Y + 5.5, hz - 6.5, 0.04);
  partBox(scene, 0.5, 11, 8, tex.glassMat, hx + 11.5, Y + 5.5, hz + 6.5, 0.04);
  makeHorse(scene, hx - 2, Y, hz - 5, 0x92400e, 1.2); makeHorse(scene, hx - 2, Y, hz + 5, 0xf8fafc, 1.2); makeHorse(scene, hx + 4, Y, hz + 8, 0x3f2718, 0.8);
  makeNPC(scene, hx + 14, Y, hz, { shirt: 0xb91c1c, pants: 0x451a03, hair: 0x451a03, coat: 0x78350f, hat: 'cowboy', tag: 'Cowboy (Horses)', rotY: Math.PI / 2 });

  // GEARS SHOP (2-Story Glass) + Gears Seller standing BEFORE the shop!
  const gx = 28, gz = 228;
  partBox(scene, 22, 12, 1.5, 0x115e59, gx + 10.5, Y + 6, gz, 0.08); reg.addSolid(gx + 10.5, Y + 6, gz, 1.5, 12, 20);
  partBox(scene, 22, 0.6, 20, 0x0f766e, gx, Y + 6.2, gz, 0.06);
  partBox(scene, 22.5, 0.8, 20.5, 0x0f172a, gx, Y + 12.4, gz, 0.08);
  partBox(scene, 0.4, 11, 7, tex.glassMat, gx - 10.5, Y + 5.5, gz - 6, 0.04);
  partBox(scene, 0.4, 11, 7, tex.glassMat, gx - 10.5, Y + 5.5, gz + 6, 0.04);
  makeNPC(scene, gx - 13, Y, gz, { shirt: 0x0f172a, pants: 0x1e293b, hair: 0xe2e8f0, hat: 'goggles', neon: 0x38bdf8, tag: 'Gears Seller', rotY: -Math.PI / 2 });

  // WEAPONS & ACCESSORIES (Old Japanese Small Showcase Shops + Sellers BEFORE each shop!)
  [
    [154, 0x991b1b, 'WEAPONS', { shirt: 0x991b1b, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, prop: 'sword', tag: 'Weapons Seller', rotY: -Math.PI / 2 }],
    [188, 0x7c3aed, 'ACCESSORIES', { shirt: 0x0f172a, pants: 0x0f172a, hair: 0x0f172a, coat: 0x1e293b, shades: true, prop: 'chain', tag: 'Accessories Seller', rotY: -Math.PI / 2 }]
  ].forEach(([sz, norenCol, title, npcOpts]) => {
    const sx = 28;
    partBox(scene, 14, 6.2, 12, tex.woodMat, sx, Y + 3.1, sz, 0.1); reg.addSolid(sx + 4, Y + 3.1, sz, 6, 6.2, 12);
    partBox(scene, 16, 1.2, 14, tex.roofMat, sx, Y + 6.8, sz, 0.08);
    [-3, 0, 3].forEach(nz => partBox(scene, 0.3, 1.8, 2.2, norenCol, sx - 7.1, Y + 4.8, sz + nz, 0.04));
    partBox(scene, 2.2, 1.6, 5.5, tex.glassMat, sx - 8.5, Y + 1.2, sz + 3, 0.05);
    partBox(scene, 2.0, 0.4, 5.2, 0x334155, sx - 8.5, Y + 0.2, sz + 3, 0.04);
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.2, 8), new THREE.MeshBasicMaterial({ map: tex.signTex(title, '#1e293b', '#facc15', 'OLD JAPAN SHOP') }));
    s.position.set(sx - 7.4, Y + 6.2, sz); scene.add(s);
    makeNPC(scene, sx - 12.5, Y, sz - 2.5, npcOpts);
  });
}