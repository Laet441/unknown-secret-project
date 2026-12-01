import manager from "./scripts/manager.js";
// import map_creator from "./scripts/map_creator.js";



const canvas = document.createElement("canvas");
canvas.style.outline = "2px solid black";
canvas.style.position = "absolute";
canvas.style.imageRendering = "pixelated";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let lastTime = 0;
let accumulator = 0;
const FIXED_STEP = 1 / 60;



function init() {
  manager.init();
  // map_creator.init("../maps/tutorial.json");
  resize();
}

function update(dt) {
  manager.update(dt);
  // map_creator.update(dt);
}

function draw() {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();

  manager.draw(ctx);
  // map_creator.draw(ctx);
}

function loop(timestamp) {
  if (!lastTime) lastTime = timestamp;

  const frameTime = Math.min((timestamp - lastTime) / 1000, 0.25);
  lastTime = timestamp;
  accumulator += frameTime;

  let steps = 0;
  while (accumulator >= FIXED_STEP && steps < 5) {
    update(FIXED_STEP);
    accumulator -= FIXED_STEP;
    steps++;
  }

  if (steps >= 5) {
    accumulator = 0;
  }

  draw();
  requestAnimationFrame(loop);
}

function resize() {
  const padding = 10;
  const dpr = window.devicePixelRatio || 1;

  const cssWidth = window.innerWidth - padding * 2;
  const cssHeight = window.innerHeight - padding * 2;

  canvas.style.left = `${padding}px`;
  canvas.style.top = `${padding}px`;
  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${cssHeight}px`;

  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
}



init();
requestAnimationFrame(loop);



window.addEventListener("resize", resize);