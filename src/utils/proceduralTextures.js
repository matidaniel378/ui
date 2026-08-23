import * as THREE from 'three';

// Generates procedural planet textures dynamically via HTML Canvas
export function createPlanetTexture(style, baseColorHex, emissiveHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseColorHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (style === 'sunPlasma') {
    // Dynamic plasma sun surface with solar flares and turbulence
    for (let i = 0; i < 400; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 10 + Math.random() * 80;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.3, 'rgba(255, 200, 50, 0.6)');
      grad.addColorStop(0.7, 'rgba(235, 90, 20, 0.3)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (style === 'cyberGrid') {
    // AI planet: Cybernetic grid network with glowing nodes
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.25)';
    ctx.lineWidth = 2;
    for (let x = 0; x < canvas.width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    // Nodes
    for (let i = 0; i < 120; i++) {
      const nx = Math.floor(Math.random() * 32) * 32;
      const ny = Math.floor(Math.random() * 16) * 32;
      ctx.fillStyle = '#00f3ff';
      ctx.shadowColor = '#00f3ff';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(nx, ny, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  } else if (style === 'gasGiant') {
    // Python planet: Jupiter-like atmospheric gas bands with great storm spot
    for (let y = 0; y < canvas.height; y++) {
      const noise = Math.sin(y * 0.08) * 0.5 + Math.cos(y * 0.03) * 0.5;
      const alpha = 0.2 + 0.3 * noise;
      ctx.fillStyle = y % 40 < 20 ? `rgba(245, 158, 11, ${alpha})` : `rgba(217, 119, 6, ${alpha})`;
      ctx.fillRect(0, y, canvas.width, 1);
    }
    // Great Storm spot
    const grad = ctx.createRadialGradient(700, 300, 10, 700, 300, 90);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.5, '#f59e0b');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(700, 300, 100, 50, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'crystalline') {
    // React planet: Crystalline ice geometric facets
    ctx.fillStyle = '#0369a1';
    for (let i = 0; i < 300; i++) {
      const x1 = Math.random() * canvas.width;
      const y1 = Math.random() * canvas.height;
      const size = 30 + Math.random() * 60;
      ctx.fillStyle = `rgba(56, 189, 248, ${0.1 + Math.random() * 0.4})`;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + size, y1 + Math.random() * 20);
      ctx.lineTo(x1 + size * 0.5, y1 + size);
      ctx.closePath();
      ctx.fill();
    }
  } else if (style === 'bioTerra') {
    // Zenny planet: Terraformed bio-luminescent continents
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 15; i++) {
      const cx = Math.random() * canvas.width;
      const cy = Math.random() * canvas.height;
      const r = 80 + Math.random() * 120;
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
      grad.addColorStop(0, 'rgba(168, 85, 247, 0.8)');
      grad.addColorStop(0.6, 'rgba(192, 132, 252, 0.4)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (style === 'metallicTech') {
    // Projects planet: Metallic tech armor plates with glowing seams
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 3;
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const w = 40 + Math.random() * 100;
      const h = 40 + Math.random() * 100;
      ctx.strokeRect(x, y, w, h);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function createRingTexture(colorHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < canvas.width; x++) {
    const alpha = Math.sin((x / canvas.width) * Math.PI * 12) * 0.5 + 0.5;
    ctx.fillStyle = `${colorHex}${Math.floor(alpha * 200).toString(16).padStart(2, '0')}`;
    ctx.fillRect(x, 0, 1, canvas.height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
