import * as THREE from 'three';

function makeTex(w, h, fn, rx = 1, ry = 1, linear = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  return t;
}

function makeNormal(w, h, drawH, rx = 1, ry = 1, strength = 2.6) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); drawH(ctx, w, h);
  const src = ctx.getImageData(0, 0, w, h).data, out = ctx.createImageData(w, h);
  const hAt = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = -(hAt(x + 1, y) - hAt(x - 1, y)) * strength;
      const ny = -(hAt(x, y + 1) - hAt(x, y - 1)) * strength;
      const len = Math.hypot(nx, ny, 1);
      const i = (y * w + x) * 4;
      out.data[i] = ((nx / len) * 0.5 + 0.5) * 255;
      out.data[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      out.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      out.data[i + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  return t;
}

export function createTextures() {
  const asphalt = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1b202b'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.18)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 12, 12);

  // Roughness Map prevents giant white reflection ball while leaving subtle damp puddle patches!
  const asphaltRough = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d4d4d4'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#484848';
    ctx.beginPath(); ctx.ellipse(90, 120, 44, 24, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(195, 65, 30, 18, -0.4, 0, Math.PI * 2); ctx.fill();
  }, 12, 12, true);

  const plazaTile = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8b9ab0'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = 'rgba(0,0,0,0.04)'; ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  }, 12, 12);

  const plazaRough = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c0c0c0'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#555555'; ctx.lineWidth = 4;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  }, 12, 12, true);

  const drawCobble = (ctx, w, h, norm = false) => {
    ctx.fillStyle = norm ? '#252525' : '#3e4a5b'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      const off = (y / 32) % 2 ? 22 : 0;
      for (let x = -22; x < w; x += 44) {
        ctx.fillStyle = norm ? '#dfdfdf' : `hsl(215,14%,${34 + Math.random() * 14}%)`;
        ctx.beginPath(); ctx.roundRect(x + off + 2, y + 2, 40, 28, 5); ctx.fill();
      }
    }
  };
  const cobble = makeTex(256, 256, (c, w, h) => drawCobble(c, w, h, false), 10, 2);
  const cobbleNorm = makeNormal(256, 256, (c, w, h) => drawCobble(c, w, h, true), 10, 2, 3.0);

  const drawBrick = (ctx, w, h, norm = false) => {
    ctx.fillStyle = norm ? '#282828' : '#582424'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 ? 16 : 0;
      for (let x = -16; x < w; x += 32) {
        ctx.fillStyle = norm ? '#e0e0e0' : `hsl(0,52%,${28 + Math.random() * 10}%)`;
        ctx.fillRect(x + off + 1, y + 1, 30, 14);
      }
    }
  };
  const brick = makeTex(256, 256, (c, w, h) => drawBrick(c, w, h, false), 5, 3);
  const brickNorm = makeNormal(256, 256, (c, w, h) => drawBrick(c, w, h, true), 5, 3, 2.4);

  const sandstone = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c8a976'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      const off = (y / 24) % 2 ? 20 : 0;
      for (let x = -20; x < w; x += 40) { ctx.fillStyle = `hsl(37,42%,${52 + Math.random() * 12}%)`; ctx.fillRect(x + off + 1, y + 1, 38, 22); }
    }
  }, 6, 3);
  const sandStoneNorm = makeNormal(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#252525'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      const off = (y / 24) % 2 ? 20 : 0;
      for (let x = -20; x < w; x += 40) { ctx.fillStyle = '#dcdcdc'; ctx.fillRect(x + off + 2, y + 2, 36, 20); }
    }
  }, 6, 3, 2.0);

  const wood = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6b3a19'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3c1c07'; ctx.lineWidth = 2;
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
    ctx.fillStyle = '#dfb85c'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.1)' : 'rgba(120,68,7,0.14)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 6, 4);

  const grass = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#2d8a4e'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#3aa65e' : '#1f6e3a';
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
  }, 8, 8);

  const caustics = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)'; ctx.lineWidth = 3;
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * w, Math.random() * h, 22 + Math.random() * 25, 12 + Math.random() * 18, Math.random() * 3, 0, Math.PI * 2);
      ctx.stroke();
    }
  }, 6, 6);

  function signTex(text, bg = '#0f172a', fg = '#facc15', sub = '') {
    return makeTex(512, 160, (ctx, w, h) => {
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = fg; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = fg; ctx.font = 'bold 42px Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, sub ? h * 0.38 : h * 0.5);
      if (sub) { ctx.font = 'bold 24px Segoe UI, sans-serif'; ctx.fillStyle = '#ffffff'; ctx.fillText(sub, w / 2, h * 0.76); }
    });
  }

  function whiteboardTex(title, lines) {
    return makeTex(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, w - 10, h - 10);
      ctx.fillStyle = '#b91c1c'; ctx.font = 'bold 30px Segoe UI, sans-serif';
      ctx.fillText(title, 26, 48);
      ctx.fillStyle = '#1e293b'; ctx.font = '22px Segoe UI, sans-serif';
      lines.forEach((ln, idx) => ctx.fillText(ln, 26, 94 + idx * 36));
    });
  }

  return {
    signTex, whiteboardTex, caustics,
    wetAsphaltMat: new THREE.MeshStandardMaterial({ map: asphalt, roughnessMap: asphaltRough, roughness: 0.9, metalness: 0.12, envMapIntensity: 0.35 }),
    plazaMat: new THREE.MeshStandardMaterial({ map: plazaTile, roughnessMap: plazaRough, roughness: 0.92, metalness: 0.05, envMapIntensity: 0.25 }),
    cobbleMat: new THREE.MeshStandardMaterial({ map: cobble, normalMap: cobbleNorm, roughness: 0.88, envMapIntensity: 0.3 }),
    brickMat: new THREE.MeshStandardMaterial({ map: brick, normalMap: brickNorm, roughness: 0.82, envMapIntensity: 0.3 }),
    sandstoneMat: new THREE.MeshStandardMaterial({ map: sandstone, normalMap: sandStoneNorm, roughness: 0.8, envMapIntensity: 0.3 }),
    woodMat: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.76, envMapIntensity: 0.3 }),
    woodSlatMat: new THREE.MeshStandardMaterial({ map: woodSlat, roughness: 0.72, envMapIntensity: 0.3 }),
    roofMat: new THREE.MeshStandardMaterial({ map: roofTile, roughness: 0.65, envMapIntensity: 0.4 }),
    corrugatedMat: new THREE.MeshStandardMaterial({ map: corrugated, roughness: 0.6, metalness: 0.4 }),
    sandMat: new THREE.MeshStandardMaterial({ map: sand, roughness: 0.92, envMapIntensity: 0.2 }),
    grassMat: new THREE.MeshStandardMaterial({ map: grass, roughness: 0.9, envMapIntensity: 0.2 }),
    glassMat: new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.34, clearcoat: 0.8 })
  };
}