import * as THREE from 'three';

const textureCache = new Map();

export function makeTerrainTexture(kind) {
  if (textureCache.has(kind)) return textureCache.get(kind);
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (kind === 'asphalt') drawAsphalt(ctx, size);
  else if (kind === 'sidewalk') drawSidewalk(ctx, size);
  else if (kind === 'gravel') drawGravel(ctx, size);
  else drawGrass(ctx, size, kind === 'dryGrass');

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(kind === 'asphalt' ? 18 : kind === 'gravel' ? 22 : 26, kind === 'asphalt' ? 18 : kind === 'gravel' ? 22 : 26);
  texture.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(kind, texture);
  return texture;
}

function drawGravel(ctx, size) {
  ctx.fillStyle = '#baa38a'; // sandy/pebbly base color
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 2000; i += 1) {
    const r = 110 + Math.floor(Math.random() * 80);
    const g = 100 + Math.floor(Math.random() * 70);
    const b = 90 + Math.floor(Math.random() * 60);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.globalAlpha = 0.48;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
  ctx.globalAlpha = 1;
}

function drawGrass(ctx, size, dry = false) {
  ctx.fillStyle = dry ? '#9d9362' : '#6f9f57';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 950; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const l = dry ? 4 + Math.random() * 8 : 3 + Math.random() * 7;
    ctx.strokeStyle = dry ? randomChoice(['#b5a66b', '#827847', '#d1bf7a']) : randomChoice(['#4f7d3b', '#83b76a', '#b4cc71']);
    ctx.globalAlpha = 0.32 + Math.random() * 0.42;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 2 - 1, y - l);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawAsphalt(ctx, size) {
  ctx.fillStyle = '#3e4242';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1800; i += 1) {
    const shade = 42 + Math.floor(Math.random() * 62);
    ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 2})`;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = '#1f2424';
  for (let i = 0; i < 10; i += 1) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * size, Math.random() * size);
    ctx.bezierCurveTo(Math.random() * size, Math.random() * size, Math.random() * size, Math.random() * size, Math.random() * size, Math.random() * size);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawSidewalk(ctx, size) {
  ctx.fillStyle = '#b8b0a1';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = 'rgba(80,72,62,0.32)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= size; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }
  for (let y = 0; y <= size; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }
  for (let i = 0; i < 500; i += 1) {
    const shade = 145 + Math.floor(Math.random() * 42);
    ctx.fillStyle = `rgba(${shade},${shade - 5},${shade - 15},0.28)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1, 1);
  }
}

function randomChoice(values) {
  return values[Math.floor(Math.random() * values.length)];
}
