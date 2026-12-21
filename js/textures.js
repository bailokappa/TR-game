import * as THREE from 'three';

function makeCanvasTex(w, h, drawFn, rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createTextures() {
  const asphalt = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1e2430'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.12)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    ctx.fillStyle = 'rgba(10,14,22,0.35)';
    ctx.beginPath(); ctx.ellipse(110, 140, 48, 26, 0.3, 0, Math.PI * 2); ctx.fill();
  }, 6, 6);

  const plazaTile = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e5e9f0'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  }, 8, 8);

  const stone = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#64748b'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      const off = (y / 32) % 2 ? 24 : 0;
      for (let x = -32; x < w; x += 48) {
        ctx.fillStyle = `hsl(215, 16%, ${38 + Math.random() * 14}%)`;
        ctx.fillRect(x + off + 2, y + 2, 44, 28);
      }
    }
  }, 4, 2);

  const brick = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5c2424'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 ? 16 : 0;
      for (let x = -16; x < w; x += 32) {
        ctx.fillStyle = `hsl(0, 52%, ${28 + Math.random() * 10}%)`;
        ctx.fillRect(x + off + 1, y + 1, 30, 14);
      }
    }
  }, 4, 3);

  const sandstone = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c8a976'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      const off = (y / 24) % 2 ? 20 : 0;
      for (let x = -20; x < w; x += 40) {
        ctx.fillStyle = `hsl(37, 42%, ${58 + Math.random() * 10}%)`;
        ctx.fillRect(x + off + 1, y + 1, 38, 22);
      }
    }
  }, 3, 2);

  const wood = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6b3a19'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#43200a'; ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, y + 4, w, 6);
    }
  }, 2, 4);

  const roofTile = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 18) {
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, y, w, 3);
      for (let x = 0; x < w; x += 22) {
        ctx.fillStyle = '#334155'; ctx.fillRect(x + 2, y + 3, 18, 12);
      }
    }
  }, 3, 3);

  const corrugated = makeCanvasTex(256, 256, (ctx, w, h) => {
    for (let x = 0; x < w; x += 12) {
      ctx.fillStyle = x % 24 === 0 ? '#475569' : '#334155';
      ctx.fillRect(x, 0, 12, h);
    }
    ctx.fillStyle = 'rgba(120,53,15,0.22)';
    ctx.fillRect(30, 160, 110, 80);
  }, 3, 2);

  const sand = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f3d27a'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(161,98,7,0.12)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 5, 3);

  function signTex(text, bg = '#0f172a', fg = '#facc15', sub = '') {
    return makeCanvasTex(512, 160, (ctx, w, h) => {
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = fg; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = fg; ctx.font = 'bold 54px Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, sub ? h * 0.4 : h * 0.5);
      if (sub) {
        ctx.font = 'bold 26px Segoe UI, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(sub, w / 2, h * 0.76);
      }
    });
  }

  return {
    asphalt, plazaTile, stone, brick, sandstone, wood, roofTile, corrugated, sand, signTex,
    wetAsphaltMat: new THREE.MeshPhysicalMaterial({ map: asphalt, roughness: 0.1, metalness: 0.25, clearcoat: 1.0, clearcoatRoughness: 0.08 }),
    plazaMat: new THREE.MeshPhysicalMaterial({ map: plazaTile, roughness: 0.14, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.1 }),
    stoneMat: new THREE.MeshStandardMaterial({ map: stone, roughness: 0.82 }),
    brickMat: new THREE.MeshStandardMaterial({ map: brick, roughness: 0.75 }),
    sandstoneMat: new THREE.MeshStandardMaterial({ map: sandstone, roughness: 0.72 }),
    woodMat: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.68 }),
    roofMat: new THREE.MeshStandardMaterial({ map: roofTile, roughness: 0.55 }),
    corrugatedMat: new THREE.MeshStandardMaterial({ map: corrugated, roughness: 0.55, metalness: 0.45 }),
    sandMat: new THREE.MeshStandardMaterial({ map: sand, roughness: 0.88 })
  };
}