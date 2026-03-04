const { createCanvas } = require('@napi-rs/canvas');
const fs = require('fs');
const path = require('path');

const TEMPLATES_DIR = path.join(__dirname, '..', 'templates');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function drawText(ctx, text, x, y, size = 16, color = '#888') {
  ctx.font = `${size}px Arial, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y);
}

function createDrake() {
  const w = 600, h = 500;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');

  // top row - disapprove
  ctx.fillStyle = '#f0d0a0';
  ctx.fillRect(0, 0, 250, 250);
  drawText(ctx, '😒', 125, 140, 60);
  ctx.fillStyle = '#fff';
  ctx.fillRect(250, 0, 350, 250);
  ctx.strokeStyle = '#ccc';
  ctx.strokeRect(250, 0, 350, 250);

  // bottom row - approve
  ctx.fillStyle = '#f0d0a0';
  ctx.fillRect(0, 250, 250, 250);
  drawText(ctx, '😏', 125, 390, 60);
  ctx.fillStyle = '#fff';
  ctx.fillRect(250, 250, 350, 250);
  ctx.strokeStyle = '#ccc';
  ctx.strokeRect(250, 250, 350, 250);

  // divider
  ctx.strokeStyle = '#999';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 250); ctx.lineTo(w, 250); ctx.stroke();

  return { canvas, meta: {
    name: 'drake',
    description: 'Drake disapprove/approve',
    image: 'drake.png',
    textZones: [
      { id: 'top', x: 250, y: 0, width: 350, height: 250, fontSize: 28, color: '#000', align: 'center', verticalAlign: 'middle' },
      { id: 'bottom', x: 250, y: 250, width: 350, height: 250, fontSize: 28, color: '#000', align: 'center', verticalAlign: 'middle' }
    ]
  }};
}

function createBrain() {
  const w = 500, h = 800;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');

  const labels = ['🧠', '🧠✨', '🧠💫', '🧠🌟💥'];
  const colors = ['#e8e8e8', '#d0d0f0', '#b0b0ff', '#8080ff'];

  for (let i = 0; i < 4; i++) {
    const y = i * 200;
    // brain side
    ctx.fillStyle = colors[i];
    ctx.fillRect(0, y, 150, 200);
    drawText(ctx, labels[i], 75, y + 110, 30);
    // text side
    ctx.fillStyle = '#fff';
    ctx.fillRect(150, y, 350, 200);
    ctx.strokeStyle = '#ccc';
    ctx.strokeRect(150, y, 350, 200);
    // divider
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  return { canvas, meta: {
    name: 'brain',
    description: 'Expanding brain (4 levels)',
    image: 'brain.png',
    textZones: [
      { id: 'level1', x: 150, y: 0, width: 350, height: 200, fontSize: 22, color: '#000', align: 'center', verticalAlign: 'middle' },
      { id: 'level2', x: 150, y: 200, width: 350, height: 200, fontSize: 22, color: '#000', align: 'center', verticalAlign: 'middle' },
      { id: 'level3', x: 150, y: 400, width: 350, height: 200, fontSize: 22, color: '#000', align: 'center', verticalAlign: 'middle' },
      { id: 'level4', x: 150, y: 600, width: 350, height: 200, fontSize: 22, color: '#000', align: 'center', verticalAlign: 'middle' }
    ]
  }};
}

function createChangeMyMind() {
  const w = 600, h = 400;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#87ceeb';
  ctx.fillRect(0, 0, w, h);
  // ground
  ctx.fillStyle = '#90ee90';
  ctx.fillRect(0, 300, w, 100);
  // table
  ctx.fillStyle = '#deb887';
  ctx.fillRect(200, 180, 250, 80);
  // sign area
  ctx.fillStyle = '#fff';
  ctx.fillRect(220, 120, 210, 60);
  ctx.strokeStyle = '#333';
  ctx.strokeRect(220, 120, 210, 60);
  // person
  drawText(ctx, '🧑‍💻', 150, 240, 50);
  // label
  drawText(ctx, 'CHANGE MY MIND', 325, 350, 14, '#555');

  return { canvas, meta: {
    name: 'change-my-mind',
    description: 'Change my mind (Steven Crowder)',
    image: 'change-my-mind.png',
    textZones: [
      { id: 'text', x: 200, y: 100, width: 250, height: 100, fontSize: 20, color: '#000', align: 'center', verticalAlign: 'middle' }
    ]
  }};
}

function createThisIsFine() {
  const w = 600, h = 300;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');

  // room on fire
  ctx.fillStyle = '#ff6600';
  ctx.fillRect(0, 0, w, h);
  // orange/yellow flames
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = `hsl(${30 + Math.random() * 30}, 100%, ${50 + Math.random() * 30}%)`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 40 + Math.random() * 60, 20 + Math.random() * 40);
  }
  // table
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(200, 180, 200, 10);
  // cup
  ctx.fillStyle = '#fff';
  ctx.fillRect(280, 155, 30, 25);
  drawText(ctx, '☕', 295, 175, 20);
  // dog
  drawText(ctx, '🐕', 250, 170, 40);
  // speech bubble area
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(350, 50, 220, 80);
  ctx.strokeStyle = '#333';
  ctx.strokeRect(350, 50, 220, 80);

  return { canvas, meta: {
    name: 'this-is-fine',
    description: 'This is fine (dog in fire)',
    image: 'this-is-fine.png',
    textZones: [
      { id: 'text', x: 350, y: 50, width: 220, height: 80, fontSize: 22, color: '#000', align: 'center', verticalAlign: 'middle' }
    ]
  }};
}

function createDistracted() {
  const w = 600, h = 400;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f5f5dc';
  ctx.fillRect(0, 0, w, h);

  // three figures
  drawText(ctx, '👩', 100, 220, 60); // girlfriend
  drawText(ctx, '👨', 300, 220, 60); // boyfriend
  drawText(ctx, '💃', 500, 220, 60); // other woman

  // label areas
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillRect(30, 280, 150, 60);
  ctx.fillRect(230, 280, 150, 60);
  ctx.fillRect(430, 280, 150, 60);
  ctx.strokeStyle = '#ccc';
  ctx.strokeRect(30, 280, 150, 60);
  ctx.strokeRect(230, 280, 150, 60);
  ctx.strokeRect(430, 280, 150, 60);

  // top text area
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillRect(150, 20, 300, 60);
  ctx.strokeStyle = '#ccc';
  ctx.strokeRect(150, 20, 300, 60);

  return { canvas, meta: {
    name: 'distracted',
    description: 'Distracted boyfriend',
    image: 'distracted.png',
    textZones: [
      { id: 'girlfriend', x: 30, y: 280, width: 150, height: 60, fontSize: 16, color: '#000', align: 'center', verticalAlign: 'middle' },
      { id: 'boyfriend', x: 230, y: 280, width: 150, height: 60, fontSize: 16, color: '#000', align: 'center', verticalAlign: 'middle' },
      { id: 'other', x: 430, y: 280, width: 150, height: 60, fontSize: 16, color: '#000', align: 'center', verticalAlign: 'middle' }
    ]
  }};
}

// Generate all
ensureDir(TEMPLATES_DIR);

const templates = [createDrake(), createBrain(), createChangeMyMind(), createThisIsFine(), createDistracted()];

for (const { canvas, meta } of templates) {
  const imgPath = path.join(TEMPLATES_DIR, meta.image);
  const metaPath = path.join(TEMPLATES_DIR, `${meta.name}.json`);
  fs.writeFileSync(imgPath, canvas.toBuffer('image/png'));
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
  console.log(`✅ ${meta.name} — ${meta.image}`);
}

console.log('\nAll placeholder templates created!');
