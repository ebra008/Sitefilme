const experience=document.getElementById('experience');
const canvas=document.getElementById('revealCanvas');
const ctx=canvas.getContext('2d');
const hint=document.getElementById('revealHint');
const revealPhoto=new Image();
revealPhoto.src='assets/iron-man-reveal.webp';
let maskCanvas=document.createElement('canvas');
let maskCtx=maskCanvas.getContext('2d');
let drawing=false;
let lastPoint=null;
const BRUSH_SIZE=190; // largura do pincel em pixels CSS

function resizeCanvas(){
  const rect=experience.getBoundingClientRect();
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(rect.width*dpr);
  canvas.height=Math.round(rect.height*dpr);
  maskCanvas.width=canvas.width;
  maskCanvas.height=canvas.height;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  maskCtx.setTransform(dpr,0,0,dpr,0,0);
  redraw();
}
function pointFromEvent(e){
  const r=experience.getBoundingClientRect();
  return {x:e.clientX-r.left,y:e.clientY-r.top};
}
function stampLine(a,b){
  maskCtx.save();
  maskCtx.globalCompositeOperation='source-over';
  maskCtx.strokeStyle='#fff';
  maskCtx.fillStyle='#fff';
  maskCtx.lineWidth=BRUSH_SIZE;
  maskCtx.lineCap='round';
  maskCtx.lineJoin='round';
  maskCtx.beginPath();
  maskCtx.moveTo(a.x,a.y);
  maskCtx.lineTo(b.x,b.y);
  maskCtx.stroke();
  maskCtx.beginPath();
  maskCtx.arc(b.x,b.y,BRUSH_SIZE/2,0,Math.PI*2);
  maskCtx.fill();
  maskCtx.restore();
  redraw();
}
function redraw(){
  const r=experience.getBoundingClientRect();
  const dpr=Math.min(window.devicePixelRatio||1,2);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,r.width,r.height);
  if(!revealPhoto.complete||!revealPhoto.naturalWidth)return;
  const scale=Math.max(r.width/revealPhoto.width,r.height/revealPhoto.height);
  const w=revealPhoto.width*scale,h=revealPhoto.height*scale;
  const x=(r.width-w)/2,y=(r.height-h)/2;
  ctx.drawImage(revealPhoto,x,y,w,h);
  ctx.globalCompositeOperation='destination-in';
  ctx.drawImage(maskCanvas,0,0,maskCanvas.width/dpr,maskCanvas.height/dpr);
  ctx.globalCompositeOperation='source-over';
}
function clearReveal(){
  maskCtx.clearRect(0,0,maskCanvas.width,maskCanvas.height);
  redraw();
}
experience.addEventListener('pointerdown',e=>{
  if(e.target.closest('.film-dock'))return;
  drawing=true;
  experience.setPointerCapture?.(e.pointerId);
  lastPoint=pointFromEvent(e);
  stampLine(lastPoint,lastPoint);
  hint.style.opacity='0';
  e.preventDefault();
});
experience.addEventListener('pointermove',e=>{
  if(!drawing)return;
  const p=pointFromEvent(e);
  if(lastPoint)stampLine(lastPoint,p);
  lastPoint=p;
  e.preventDefault();
});
function stopDrawing(){
  if(!drawing)return;
  drawing=false;
  lastPoint=null;
  clearReveal();
  hint.style.opacity='1';
}
experience.addEventListener('pointerup',stopDrawing);
experience.addEventListener('pointercancel',stopDrawing);
experience.addEventListener('lostpointercapture',stopDrawing);
window.addEventListener('resize',resizeCanvas);
revealPhoto.onload=resizeCanvas;
resizeCanvas();

const films=[['01','O INCRÍVEL HULK','2008'],['02','HOMEM DE FERRO','2008'],['03','HOMEM DE FERRO 2','2010'],['04','OS VINGADORES','2012'],['05','HOMEM DE FERRO 3','2013'],['06','VINGADORES: ERA DE ULTRON','2015'],['07','CAPITÃO AMÉRICA: GUERRA CIVIL','2016'],['08','HOMEM-ARANHA: DE VOLTA AO LAR','2017'],['09','VINGADORES: GUERRA INFINITA','2018'],['10','VINGADORES: ULTIMATO','2019']];
function fill(target){films.forEach(([n,t,y])=>{const el=document.createElement('div');el.className='film-item';el.innerHTML=`<span class="film-number">${n}</span><span class="film-title">${t}</span><span class="film-year">${y}</span>`;target.appendChild(el)})}
fill(document.getElementById('tickerGroup'));fill(document.getElementById('tickerClone'));
