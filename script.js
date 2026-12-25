const experience=document.getElementById('experience');
const revealImage=document.getElementById('revealImage');
const hint=document.getElementById('revealHint');
function revealAt(x,y,active=true){const r=experience.getBoundingClientRect();revealImage.style.setProperty('--pointer-x',`${x-r.left}px`);revealImage.style.setProperty('--pointer-y',`${y-r.top}px`);revealImage.style.setProperty('--reveal-size',active?`${Math.max(r.width,r.height)*.19}px`:'0px');hint.style.opacity=active?'0':'1'}
experience.addEventListener('pointermove',e=>revealAt(e.clientX,e.clientY,true));
experience.addEventListener('pointerdown',e=>revealAt(e.clientX,e.clientY,true));
experience.addEventListener('pointerleave',()=>{revealImage.style.setProperty('--reveal-size','0px');hint.style.opacity='1'});
const films=[['01','O INCRÍVEL HULK','2008'],['02','HOMEM DE FERRO','2008'],['03','HOMEM DE FERRO 2','2010'],['04','OS VINGADORES','2012'],['05','HOMEM DE FERRO 3','2013'],['06','VINGADORES: ERA DE ULTRON','2015'],['07','CAPITÃO AMÉRICA: GUERRA CIVIL','2016'],['08','HOMEM-ARANHA: DE VOLTA AO LAR','2017'],['09','VINGADORES: GUERRA INFINITA','2018'],['10','VINGADORES: ULTIMATO','2019']];
function fill(target){films.forEach(([n,t,y])=>{const el=document.createElement('div');el.className='film-item';el.innerHTML=`<span class="film-number">${n}</span><span class="film-title">${t}</span><span class="film-year">${y}</span>`;target.appendChild(el)})}
fill(document.getElementById('tickerGroup'));fill(document.getElementById('tickerClone'));