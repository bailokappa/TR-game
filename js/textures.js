import * as THREE from 'three';

function makeTex(w, h, fn, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createTextures() {
  const asphalt = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#181e29'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.16)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    ctx.fillStyle = 'rgba(10,16,28,0.45)';
    ctx.beginPath(); ctx.ellipse(128, 128, 60, 32, 0.25, 0, Math.PI * 2); ctx.fill();
  }, 10, 10);

  const plazaTile = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  }, 12, 12);

  const cobble = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#475569'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      const off = (y / 32) % 2 ? 22 : 0;
      for (let x = -22; x < w; x += 44) {
        ctx.fillStyle = `hsl(215,14%,${34 + Math.random() * 14}%)`;
        ctx.beginPath(); ctx.roundRect(x + off + 2, y + 2, 40, 28, 5); ctx.fill();
      }
    }
  }, 10, 2);

  const brick = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5c2424'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 ? 16 : 0;
      for (let x = -16; x < w; x += 32) { ctx.fillStyle = `hsl(0,52%,${28 + Math.random() * 10}%)`; ctx.fillRect(x + off + 1, y + 1, 30, 14); }
    }
  }, 5, 3);

  const sandstone = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c8a976'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      const off = (y / 24) % 2 ? 20 : 0;
      for (let x = -20; x < w; x += 40) { ctx.fillStyle = `hsl(37,42%,${54 + Math.random() * 10}%)`; ctx.fillRect(x + off + 1, y + 1, 38, 22); }
    }
  }, 6, 3);

  const wood = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6b3a19'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#43200a'; ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }, 2, 6);

  const woodSlat = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9a5b25'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) { ctx.fillStyle = y % 32 === 0 ? '#78350f' : '#b45309'; ctx.fillRect(0, y, w, 13); }
  }, 2, 2);

  const roofTile = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 18) {
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, y, w, 3);
      for (let x = 0; x < w; x += 22) { ctx.fillStyle = '#334155'; ctx.fillRect(x + 2, y + 3, 18, 12); }
    }
  }, 4, 4);

  const corrugated = makeTex(256, 256, (ctx, w, h) => {
    for (let x = 0; x < w; x += 12) { ctx.fillStyle = x % 24 === 0 ? '#475569' : '#334155'; ctx.fillRect(x, 0, 12, h); }
  }, 3, 2);

  const sand = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#eac76c'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.1)' : 'rgba(161,98,7,0.12)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 6, 4);

  function signTex(text, bg = '#0f172a', fg = '#facc15', sub = '') {
    return makeTex(512, 160, (ctx, w, h) => {
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = fg; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = fg; ctx.font = 'bold 44px Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, sub ? h * 0.38 : h * 0.5);
      if (sub) { ctx.font = 'bold 24px Segoe UI, sans-serif'; ctx.fillStyle = '#ffffff'; ctx.fillText(sub, w / 2, h * 0.76); }
    });
  }

  return {
    signTex,
    wetAsphaltMat: new THREE.MeshPhysicalMaterial({ map: asphalt, roughness: 0.06, metalness: 0.25, clearcoat: 1.0, clearcoatRoughness: 0.04 }),
    plazaMat: new THREE.MeshPhysicalMaterial({ map: plazaTile, roughness: 0.14, metalness: 0.15, clearcoat: 0.88, clearcoatRoughness: 0.08 }),
    cobbleMat: new THREE.MeshStandardMaterial({ map: cobble, roughness: 0.85 }),
    brickMat: new THREE.MeshStandardMaterial({ map: brick, roughness: 0.75 }),
    sandstoneMat: new THREE.MeshStandardMaterial({ map: sandstone, roughness: 0.72 }),
    woodMat: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.7 }),
    woodSlatMat: new THREE.MeshStandardMaterial({ map: woodSlat, roughness: 0.65 }),
    roofMat: new THREE.MeshStandardMaterial({ map: roofTile, roughness: 0.55 }),
    corrugatedMat: new THREE.MeshStandardMaterial({ map: corrugated, roughness: 0.55, metalness: 0.4 }),
    sandMat: new THREE.MeshStandardMaterial({ map: sand, roughness: 0.88 }),
    glassMat: new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.34, clearcoat: 1.0 })
  };
}