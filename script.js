
const stage = document.getElementById("stage");
const canvas = document.getElementById("revealCanvas");
const ctx = canvas.getContext("2d");

const revealImage = new Image();
revealImage.src = "Assets/iron-man-reveal.webp";

const maskCanvas = document.createElement("canvas");
const maskCtx = maskCanvas.getContext("2d");

let isDrawing = false;
let lastX = 0;
let lastY = 0;

const brushSize = 240;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  maskCanvas.width = width * dpr;
  maskCanvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  clearReveal();
}

function clearReveal() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
}

function drawReveal() {
  if (!revealImage.complete || !revealImage.naturalWidth) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  const imageRatio = revealImage.naturalWidth / revealImage.naturalHeight;
  const screenRatio = width / height;

  let drawWidth;
  let drawHeight;

  if (imageRatio > screenRatio) {
    drawHeight = height;
    drawWidth = height * imageRatio;
  } else {
    drawWidth = width;
    drawHeight = width / imageRatio;
  }

  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(revealImage, x, y, drawWidth, drawHeight);

  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(maskCanvas, 0, 0, width, height);
  ctx.globalCompositeOperation = "source-over";
}

function getPosition(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function paint(x, y) {
  maskCtx.lineCap = "round";
  maskCtx.lineJoin = "round";
  maskCtx.strokeStyle = "#fff";
  maskCtx.fillStyle = "#fff";
  maskCtx.lineWidth = brushSize;

  maskCtx.beginPath();
  maskCtx.moveTo(lastX, lastY);
  maskCtx.lineTo(x, y);
  maskCtx.stroke();

  maskCtx.beginPath();
  maskCtx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
  maskCtx.fill();

  lastX = x;
  lastY = y;

  drawReveal();
}

stage.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;

  isDrawing = true;
  stage.setPointerCapture(event.pointerId);

  const position = getPosition(event);

  lastX = position.x;
  lastY = position.y;

  paint(position.x, position.y);
});

stage.addEventListener("pointermove", (event) => {
  if (!isDrawing) return;

  const position = getPosition(event);
  paint(position.x, position.y);
});

function stopDrawing() {
  if (!isDrawing) return;

  isDrawing = false;
  clearReveal();
}

stage.addEventListener("pointerup", stopDrawing);
stage.addEventListener("pointercancel", stopDrawing);
stage.addEventListener("lostpointercapture", stopDrawing);

revealImage.onload = () => {
  drawReveal();
};

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

/* Duplica as capas para criar a faixa infinita */
const filmTrack = document.getElementById("filmTrack");

if (filmTrack) {
  const originalPosters = Array.from(filmTrack.children);

  originalPosters.forEach((poster) => {
    const clone = poster.cloneNode(true);
    clone.alt = "";
    filmTrack.appendChild(clone);
  });

  filmTrack.querySelectorAll("img").forEach((poster) => {
    poster.addEventListener("error", () => {
      poster.style.display = "none";
    });
  });
}
