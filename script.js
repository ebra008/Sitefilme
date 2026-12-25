const stage = document.getElementById('stage');
const canvas = document.getElementById('reveal');
const ctx = canvas.getContext('2d', { alpha: true });
const mask = document.createElement('canvas');
const maskCtx = mask.getContext('2d');
const revealPhoto = new Image();
revealPhoto.src = 'assets/iron-man-reveal.webp';

let active = false;
let previous = null;
const brushWidth = 230;

function dimensions() {
  const rect = stage.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  mask.width = canvas.width;
  mask.height = canvas.height;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  maskCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
  paint();
}

function paint() {
  const rect = stage.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, rect.width, rect.height);
  if (!revealPhoto.complete || !revealPhoto.naturalWidth) return;

  const scale = Math.max(rect.width / revealPhoto.width, rect.height / revealPhoto.height);
  const width = revealPhoto.width * scale;
  const height = revealPhoto.height * scale;
  ctx.drawImage(revealPhoto, (rect.width - width) / 2, (rect.height - height) / 2, width, height);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(mask, 0, 0, rect.width, rect.height);
  ctx.globalCompositeOperation = 'source-over';
}

function point(event) {
  const rect = stage.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function brush(from, to) {
  maskCtx.save();
  maskCtx.globalCompositeOperation = 'source-over';
  maskCtx.strokeStyle = '#fff';
  maskCtx.fillStyle = '#fff';
  maskCtx.lineWidth = brushWidth;
  maskCtx.lineCap = 'round';
  maskCtx.lineJoin = 'round';
  maskCtx.beginPath();
  maskCtx.moveTo(from.x, from.y);
  maskCtx.lineTo(to.x, to.y);
  maskCtx.stroke();
  maskCtx.beginPath();
  maskCtx.arc(to.x, to.y, brushWidth / 2, 0, Math.PI * 2);
  maskCtx.fill();
  maskCtx.restore();
  paint();
}

function begin(event) {
  if (event.target.closest('.film-strip')) return;
  active = true;
  previous = point(event);
  stage.setPointerCapture?.(event.pointerId);
  brush(previous, previous);
  event.preventDefault();
}
function move(event) {
  if (!active) return;
  const next = point(event);
  brush(previous || next, next);
  previous = next;
  event.preventDefault();
}
function end() {
  if (!active) return;
  active = false;
  previous = null;
  maskCtx.clearRect(0, 0, mask.width, mask.height);
  paint();
}

stage.addEventListener('pointerdown', begin);
stage.addEventListener('pointermove', move);
stage.addEventListener('pointerup', end);
stage.addEventListener('pointercancel', end);
stage.addEventListener('lostpointercapture', end);
window.addEventListener('resize', dimensions);
revealPhoto.addEventListener('load', dimensions);
dimensions();

const movies = [
  ['Homem de Ferro', 'https://image.tmdb.org/t/p/w342/78lPtwv72eTNqFW9COBYI0dWDJa.jpg'],
  ['O Incrível Hulk', 'https://image.tmdb.org/t/p/w342/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg'],
  ['Homem de Ferro 2', 'https://image.tmdb.org/t/p/w342/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg'],
  ['Os Vingadores', 'https://image.tmdb.org/t/p/w342/cezWGskHW5B5OT4dSAQVkCGPx4.jpg'],
  ['Homem de Ferro 3', 'https://image.tmdb.org/t/p/w342/qhPtAc1TKbMPq48qi7WUUpnaZc.jpg'],
  ['Vingadores: Era de Ultron', 'https://image.tmdb.org/t/p/w342/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg'],
  ['Capitão América: Guerra Civil', 'https://image.tmdb.org/t/p/w342/rAGiSaB5p3Q2a2lQx8n1A0g8Z8m.jpg'],
  ['Homem-Aranha: De Volta ao Lar', 'https://image.tmdb.org/t/p/w342/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg'],
  ['Vingadores: Guerra Infinita', 'https://image.tmdb.org/t/p/w342/7WsyChQLEftFiDOVTGkeit9S7wh.jpg'],
  ['Vingadores: Ultimato', 'https://image.tmdb.org/t/p/w342/or06FN3Dka5tukK1e9sl16pB3iy.jpg']
];

// Duplica a sequência para a animação formar um loop sem interrupção.
const track = document.getElementById('filmTrack');
function addPosters() {
  movies.forEach(([title, src]) => {
    const poster = document.createElement('div');
    poster.className = 'poster';
    const img = document.createElement('img');
    img.src = src;
    img.alt = title;
    img.loading = 'lazy';
    img.onerror = () => { poster.style.display = 'none'; };
    poster.appendChild(img);
    track.appendChild(poster);
  });
}
addPosters();
addPosters();
