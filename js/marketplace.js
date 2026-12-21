import * as THREE from 'three';
import { partBox, partCyl, makeLabel, makeNPC, makeMotorcycle, makeHorse, makeStreetLamp } from './props.js';

export function buildMarketplace(scene, tex, reg) {
  reg.makeBridge(0, 25, 0, 86);
  partBox(scene, 68, 1.6, 94, tex.wetAsphaltMat, 0, 0, 132, 0.25);
  reg.addWalkBox(0, 132, 68, 94, 0.8);
  makeLabel(scene, 'MARKETPLACE', 0, 15, 89, '#0f172a', '#facc15', 17);
  makeStreetLamp(scene, -18, 0.8, 95); makeStreetLamp(scene, 18, 0.8, 95, Math.PI);

  // LEFT SIDE (Player Right): Donate Robux, Bike Garage + 5 Iconic Bikes, Cowboy & Horses
  makeNPC(scene, -26, 0.8, 94, { shirt: 0x334155, pants: 0x0f172a, hair: 0x0f172a, hat: 'hood', tag: 'Donate Robux for Devs' });

  partBox(scene, 17, 7.8, 16, 0x334155, -24, 4.7, 118, 0.15); reg.addSolid(-24, 4.7, 118, 17, 7.8, 16);
  partBox(scene, 17.5, 0.4, 16.5, 0x38bdf8, -24, 8.7, 118, 0.06, 0x38bdf8, 1.4);
  // 5 Sculpted Tokyo Revengers Bikes: Mikey CB250T, Draken Zephyr, Mitsuya GSX400, White Dio Scooter, South Red Cruiser
  makeMotorcycle(scene, -29, 0.8, 129, 0x0f172a, 0.25, false);
  makeMotorcycle(scene, -26, 0.8, 129, 0xea580c, 0.25, false);
  makeMotorcycle(scene, -23, 0.8, 129, 0x1e3a8a, 0.25, false);
  makeMotorcycle(scene, -20, 0.8, 129, 0xf8fafc, 0.25, true);
  makeMotorcycle(scene, -17, 0.8, 129, 0xdc2626, 0.25, false);
  makeNPC(scene, -12, 0.8, 118, { shirt: 0x1e293b, pants: 0x334155, hair: 0x0f172a, tag: 'Buy Bikes Here' });

  // Horse Barn + 3 Sculpted Horses + Cowboy
  partBox(scene, 14, 6.8, 14, tex.woodMat, -24, 4.2, 152, 0.15); reg.addSolid(-24, 4.2, 152, 14, 6.8, 14);
  makeHorse(scene, -18, 0.8, 162, 0x92400e, 0.4);
  makeHorse(scene, -23, 0.8, 162, 0xf8fafc, 0.2);
  makeHorse(scene, -28, 0.8, 162, 0x3f2718, 0.0);
  makeNPC(scene, -12, 0.8, 152, { shirt: 0xb45309, pants: 0x1e3a8a, hair: 0x451a03, hat: 'cowboy', tag: 'Cowboy: Buy Horses' });

  // RIGHT SIDE (Player Left): Weapons, Accessories, Gears
  [
    [104, 0x1e293b, 0xef4444, 'WEAPONS', 0x991b1b, 'Buy Weapons Here'],
    [132, 0x581c87, 0xec4899, 'ACCESSORIES', 0xec4899, 'Accessories'],
    [160, 0x115e59, 0x2dd4bf, 'GEARS', 0x0284c7, 'Gears Shop']
  ].forEach(([sz, bCol, nCol, txt, shirt, tag]) => {
    partBox(scene, 14, 7.2, 14, bCol, 24, 4.4, sz, 0.15); reg.addSolid(24, 4.4, sz, 14, 7.2, 14);
    partBox(scene, 14.4, 0.35, 14.4, nCol, 24, 8.1, sz, 0.06, nCol, 1.5);
    const s = new THREE.Mesh(new THREE.BoxGeometry(8, 2.2, 0.3), new THREE.MeshBasicMaterial({ map: tex.signTex(txt, '#0f172a', '#ffffff') }));
    s.position.set(16.9, 6.2, sz); s.rotation.y = -Math.PI / 2; scene.add(s);
    makeNPC(scene, 14, 0.8, sz, { shirt, pants: 0x0f172a, hair: 0x0f172a, tag });
  });

  // LEFT CIRCULAR ISLAND: IZANA KUROKAWA (Obsidian Tower + Geodesic Dark Dome + Crimson Ring)
  reg.makeBridge(-32, 132, -80, 132);
  partCyl(scene, 29, 29, 1.6, 0x1e293b, -108, 0, 132, 36); reg.addWalkCyl(-108, 132, 29, 0.8);
  partBox(scene, 17, 24, 17, 0x090d16, -108, 12.8, 132, 0.2); reg.addSolid(-108, 12.8, 132, 17, 24, 17);
  // Vertical Crimson Ribs & Red Halo Ring
  [-6, 0, 6].forEach(rx => partBox(scene, 0.55, 24, 17.5, 0x991b1b, -108 + rx, 12.8, 132, 0.05));
  partBox(scene, 17.8, 1.0, 17.8, 0xdc2626, -108, 24.8, 132, 0.08, 0xdc2626, 2.2);
  const izDome = new THREE.Mesh(new THREE.SphereGeometry(9.6, 24, 24), new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.06, metalness: 0.3, clearcoat: 1.0, emissive: 0x7f1d1d, emissiveIntensity: 0.5 }));
  izDome.position.set(-108, 30, 132); scene.add(izDome);
  const izWire = new THREE.Mesh(new THREE.IcosahedronGeometry(9.7, 2), new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true, transparent: true, opacity: 0.45 }));
  izWire.position.set(-108, 30, 132); scene.add(izWire);
  makeNPC(scene, -108, 0.8, 116, { shirt: 0xdc2626, pants: 0x0f172a, hair: 0xf8fafc, coat: 0x991b1b, tag: 'BOSS: Izana Kurokawa' });
  makeLabel(scene, 'IZANA TOWER (TENJIKU)', -108, 42, 132, '#450a0a', '#fca5a5', 15);

  // RIGHT CIRCULAR ISLAND: MIKEY'S APARTMENT (Concrete/Wood + Balconies + Warm Clear Glass Dome)
  reg.makeBridge(32, 132, 80, 132);
  partCyl(scene, 29, 29, 1.6, 0x475569, 108, 0, 132, 36); reg.addWalkCyl(108, 132, 29, 0.8);
  partBox(scene, 19, 17, 16, 0xd6d3d1, 108, 9.3, 132, 0.2); reg.addSolid(108, 9.3, 132, 19, 17, 16);
  [6, 11, 15.5].forEach(by => partBox(scene, 20.2, 0.7, 17.2, 0x78350f, 108, by, 132, 0.06));
  const mkDome = new THREE.Mesh(new THREE.SphereGeometry(8.8, 24, 24), new THREE.MeshPhysicalMaterial({ color: 0xfef08a, roughness: 0.05, transparent: true, opacity: 0.8, emissive: 0xf59e0b, emissiveIntensity: 0.8 }));
  mkDome.position.set(108, 23, 132); scene.add(mkDome);
  const mkWire = new THREE.Mesh(new THREE.IcosahedronGeometry(8.9, 2), new THREE.MeshBasicMaterial({ color: 0xfde047, wireframe: true, transparent: true, opacity: 0.5 }));
  mkWire.position.set(108, 23, 132); scene.add(mkWire);
  makeMotorcycle(scene, 96, 0.8, 118, 0x0f172a, 0.4, false); // Mikey CB250T outside
  makeNPC(scene, 108, 0.8, 116, { shirt: 0x0f172a, pants: 0x0f172a, hair: 0xfde047, coat: 0x1e293b, tag: 'Mikey (Brother)' });
  makeLabel(scene, 'EVENT TIMES ONLY', 108, 34, 132, '#0f172a', '#fde047', 15);
}