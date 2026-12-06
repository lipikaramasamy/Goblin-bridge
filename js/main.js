// 1. Get the canvas element from index.html
const canvas = document.getElementById("gameCanvas");

// 2. Initialize the 2D drawing context
const ctx = canvas.getContext("2d");

// Draw sky gradient, glowing moon/sun, and soft clouds
function drawSkyAndClouds() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#1d3557");
  skyGrad.addColorStop(0.55, "#457b9d");
  skyGrad.addColorStop(1, "#a8dadc");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft glowing sun/moon behind the clouds
  const sunGlow = ctx.createRadialGradient(710, 95, 10, 710, 95, 80);
  sunGlow.addColorStop(0, "rgba(255, 243, 176, 0.95)");
  sunGlow.addColorStop(0.4, "rgba(255, 224, 130, 0.45)");
  sunGlow.addColorStop(1, "rgba(255, 224, 130, 0)");
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(710, 95, 80, 0, Math.PI * 2);
  ctx.fill();

  // Layered fluffy clouds
  const clouds = [
    { x: 130, y: 85, scale: 1 },
    { x: 430, y: 65, scale: 0.85 },
    { x: 760, y: 120, scale: 0.95 }
  ];

  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  clouds.forEach((c) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 24 * c.scale, 0, Math.PI * 2);
    ctx.arc(c.x + 26 * c.scale, c.y - 10 * c.scale, 28 * c.scale, 0, Math.PI * 2);
    ctx.arc(c.x + 56 * c.scale, c.y, 22 * c.scale, 0, Math.PI * 2);
    ctx.arc(c.x + 28 * c.scale, c.y + 8 * c.scale, 22 * c.scale, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Draw distant layered mountain silhouettes
function drawMountains() {
  // Far mountains
  ctx.fillStyle = "#2b4257";
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.lineTo(110, 220);
  ctx.lineTo(250, 340);
  ctx.lineTo(410, 185);
  ctx.lineTo(560, 330);
  ctx.lineTo(720, 200);
  ctx.lineTo(900, 350);
  ctx.lineTo(900, 430);
  ctx.closePath();
  ctx.fill();

  // Closer misty mountains
  ctx.fillStyle = "#1f363d";
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.lineTo(170, 270);
  ctx.lineTo(340, 380);
  ctx.lineTo(510, 250);
  ctx.lineTo(680, 375);
  ctx.lineTo(840, 265);
  ctx.lineTo(900, 320);
  ctx.lineTo(900, 430);
  ctx.closePath();
  ctx.fill();
}

// Draw a single stylized pine tree
function drawPineTree(x, baseY, height, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < 3; i++) {
    const tierTop = baseY - height + i * (height * 0.24);
    const tierBottom = tierTop + height * 0.42;
    const halfWidth = (height * 0.22) + i * (height * 0.08);
    ctx.beginPath();
    ctx.moveTo(x, tierTop);
    ctx.lineTo(x - halfWidth, tierBottom);
    ctx.lineTo(x + halfWidth, tierBottom);
    ctx.closePath();
    ctx.fill();
  }
}

// Draw layered enchanted forest background trees
function drawForestLayer() {
  // Back row of dark forest trees
  const backTrees = [55, 145, 235, 340, 455, 565, 675, 785, 865];
  backTrees.forEach((x, idx) => {
    const h = 135 + (idx % 3) * 22;
    drawPineTree(x, 435, h, "#16302b");
  });

  // Front row of richer emerald trees
  const frontTrees = [20, 105, 195, 395, 505, 625, 730, 825];
  frontTrees.forEach((x, idx) => {
    const h = 105 + (idx % 2) * 25;
    drawPineTree(x, 438, h, "#1e4631");
  });
}

// Draw flowing blue river below the platforms
function drawRiver() {
  const riverGrad = ctx.createLinearGradient(0, 430, 0, canvas.height);
  riverGrad.addColorStop(0, "#219ebc");
  riverGrad.addColorStop(0.5, "#126782");
  riverGrad.addColorStop(1, "#023047");
  ctx.fillStyle = riverGrad;
  ctx.fillRect(0, 430, canvas.width, 70);

  // Subtle flowing water ripples
  ctx.strokeStyle = "rgba(180, 240, 255, 0.45)";
  ctx.lineWidth = 2;
  const ripples = [
    { x: 315, y: 448, w: 65 },
    { x: 430, y: 462, w: 85 },
    { x: 525, y: 445, w: 55 },
    { x: 350, y: 480, w: 95 },
    { x: 495, y: 482, w: 70 }
  ];
  ripples.forEach((r) => {
    ctx.beginPath();
    ctx.moveTo(r.x, r.y);
    ctx.quadraticCurveTo(r.x + r.w / 2, r.y - 4, r.x + r.w, r.y);
    ctx.stroke();
  });
}

// Draw a detailed wooden and stone platform with grass on top
function drawPlatform(x, y, width, height) {
  // Drop shadow over the river
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(x + 6, y + 6, width, height);

  // Stone cliff base
  const stoneGrad = ctx.createLinearGradient(x, y, x, y + height);
  stoneGrad.addColorStop(0, "#5c677d");
  stoneGrad.addColorStop(1, "#33415c");
  ctx.fillStyle = stoneGrad;
  ctx.fillRect(x, y + 20, width, height - 20);

  // Stone block seams for texture
  ctx.strokeStyle = "rgba(25, 30, 45, 0.45)";
  ctx.lineWidth = 2;
  for (let rowY = y + 46; rowY < y + height; rowY += 26) {
    ctx.beginPath();
    ctx.moveTo(x, rowY);
    ctx.lineTo(x + width, rowY);
    ctx.stroke();
  }
  for (let colX = x + 45; colX < x + width; colX += 55) {
    ctx.beginPath();
    ctx.moveTo(colX, y + 22);
    ctx.lineTo(colX, y + height);
    ctx.stroke();
  }

  // Wooden plank deck
  ctx.fillStyle = "#7f4f24";
  ctx.fillRect(x - 4, y + 6, width + 8, 18);
  ctx.fillStyle = "#9c6644";
  ctx.fillRect(x - 4, y + 6, width + 8, 5);

  // Vertical wood plank dividers
  ctx.strokeStyle = "#582f0e";
  ctx.lineWidth = 2;
  for (let plankX = x + 22; plankX < x + width; plankX += 26) {
    ctx.beginPath();
    ctx.moveTo(plankX, y + 6);
    ctx.lineTo(plankX, y + 24);
    ctx.stroke();
  }

  // Lush grass trim along the top edge
  ctx.fillStyle = "#38b000";
  ctx.fillRect(x - 4, y, width + 8, 8);
  ctx.fillStyle = "#70e000";
  for (let gx = x; gx < x + width; gx += 18) {
    ctx.beginPath();
    ctx.arc(gx + 6, y + 6, 6, 0, Math.PI);
    ctx.fill();
  }
}

// Draw decorative mushrooms, flowers, and rocks
function drawMushroom(x, groundY) {
  ctx.fillStyle = "#f8edeb";
  ctx.fillRect(x - 3, groundY - 10, 6, 10);

  ctx.fillStyle = "#d62828";
  ctx.beginPath();
  ctx.arc(x, groundY - 10, 10, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - 4, groundY - 14, 2, 0, Math.PI * 2);
  ctx.arc(x + 3, groundY - 15, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

function drawFlower(x, groundY, petalColor) {
  ctx.strokeStyle = "#2d6a4f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.lineTo(x, groundY - 11);
  ctx.stroke();

  ctx.fillStyle = petalColor;
  ctx.beginPath();
  ctx.arc(x, groundY - 13, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.arc(x, groundY - 13, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawRock(x, groundY, scale) {
  ctx.fillStyle = "#6c757d";
  ctx.beginPath();
  ctx.ellipse(x, groundY - 5 * scale, 12 * scale, 7 * scale, 0, Math.PI, 0);
  ctx.fill();
}

function drawBush(x, groundY, scale = 1) {
  ctx.fillStyle = "#2d6a4f";
  ctx.beginPath();
  ctx.arc(x - 10 * scale, groundY - 6 * scale, 9 * scale, 0, Math.PI * 2);
  ctx.arc(x + 10 * scale, groundY - 6 * scale, 9 * scale, 0, Math.PI * 2);
  ctx.arc(x, groundY - 12 * scale, 11 * scale, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#40916c";
  ctx.beginPath();
  ctx.arc(x, groundY - 14 * scale, 7 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function drawLevel1Guidance() {
  // Welcome, controls, and objective banner for first-time players
  ctx.save();
  ctx.fillStyle = "rgba(10, 26, 18, 0.78)";
  ctx.strokeStyle = "#b88a2e";
  ctx.lineWidth = 2;
  ctx.fillRect(195, 14, 510, 66);
  ctx.strokeRect(195, 14, 510, 66);

  ctx.textAlign = "center";
  ctx.fillStyle = "#f4c430";
  ctx.font = "bold 16px Georgia, serif";
  ctx.fillText("Welcome to Goblin Forest!", 450, 35);

  ctx.fillStyle = "#e6efe6";
  ctx.font = "13px Segoe UI, sans-serif";
  ctx.fillText("Objective: Cross the bridge and reach the golden gate!", 450, 54);

  ctx.fillStyle = "#b7d1b9";
  ctx.font = "12px Segoe UI, sans-serif";
  ctx.fillText("Arrow Keys / WASD to Move  •  Space to Jump  •  Hold E to Build Bridge", 450, 72);

  // Subtle guidance arrow over the river gap until a bridge is placed
  if (placedBridges.length === 0) {
    const bob = Math.sin(performance.now() * 0.004) * 4;
    ctx.fillStyle = "#ffd166";
    ctx.font = "bold 14px Segoe UI, sans-serif";
    ctx.fillText("Hold E here to build bridge  →", 420, 285 + bob);
  }
  ctx.restore();
}

function drawDecorations() {
  // Left starting platform bushes, mushrooms, flowers, and rocks
  drawBush(65, 320, 1.0);
  drawMushroom(48, 320);
  drawMushroom(285, 320);
  drawFlower(195, 320, "#ff70a6");
  drawFlower(220, 320, "#ffbe0b");
  drawRock(255, 320, 1.1);

  // Right goal platform bushes, flowers, mushrooms, and rocks
  drawBush(610, 320, 1.1);
  drawRock(565, 320, 1.2);
  drawFlower(645, 320, "#9b5de5");
  drawMushroom(685, 320);
  drawFlower(835, 320, "#ff70a6");
}

// Draw a cute fantasy adventurer character on the left platform
function drawPlayer(x, groundY) {
  // Soft shadow under feet
  ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
  ctx.beginPath();
  ctx.ellipse(x, groundY + 1, 16, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Boots
  ctx.fillStyle = "#4a2c11";
  ctx.fillRect(x - 10, groundY - 8, 8, 8);
  ctx.fillRect(x + 2, groundY - 8, 8, 8);

  // Blue adventurer tunic
  ctx.fillStyle = "#1d70b8";
  ctx.fillRect(x - 12, groundY - 28, 24, 21);

  // Golden belt
  ctx.fillStyle = "#f4c430";
  ctx.fillRect(x - 12, groundY - 15, 24, 3);

  // Head
  ctx.fillStyle = "#ffd6a5";
  ctx.beginPath();
  ctx.arc(x, groundY - 36, 11, 0, Math.PI * 2);
  ctx.fill();

  // Cute eyes
  ctx.fillStyle = "#1b1b1b";
  ctx.beginPath();
  ctx.arc(x - 4, groundY - 36, 1.8, 0, Math.PI * 2);
  ctx.arc(x + 4, groundY - 36, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Pointed fantasy hood/hat
  ctx.fillStyle = "#2b9348";
  ctx.beginPath();
  ctx.moveTo(x - 14, groundY - 41);
  ctx.lineTo(x + 2, groundY - 62);
  ctx.lineTo(x + 14, groundY - 41);
  ctx.closePath();
  ctx.fill();

  // Wooden staff
  ctx.strokeStyle = "#6b4226";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 16, groundY);
  ctx.lineTo(x + 16, groundY - 46);
  ctx.stroke();

  // Glowing orb on staff
  ctx.fillStyle = "#72efdd";
  ctx.beginPath();
  ctx.arc(x + 16, groundY - 48, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

// Draw a glowing golden destination portal on the right platform
function drawPortal(x, groundY) {
  const centerY = groundY - 36;

  // Outer golden aura
  const aura = ctx.createRadialGradient(x, centerY, 8, x, centerY, 52);
  aura.addColorStop(0, "rgba(255, 230, 109, 0.95)");
  aura.addColorStop(0.5, "rgba(244, 196, 48, 0.45)");
  aura.addColorStop(1, "rgba(244, 196, 48, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x, centerY, 52, 0, Math.PI * 2);
  ctx.fill();

  // Stone portal arch
  ctx.strokeStyle = "#b88a2e";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(x, centerY, 22, 32, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Swirling inner golden core
  const core = ctx.createRadialGradient(x, centerY, 3, x, centerY, 24);
  core.addColorStop(0, "#ffffff");
  core.addColorStop(0.5, "#ffd700");
  core.addColorStop(1, "#e09f3e");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.ellipse(x, centerY, 17, 27, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Draw floating magical particles across the scene
function drawMagicalParticles() {
  const particles = [
    { x: 180, y: 245, r: 3, color: "rgba(255, 243, 176, 0.85)" },
    { x: 330, y: 270, r: 2.5, color: "rgba(114, 239, 221, 0.8)" },
    { x: 445, y: 225, r: 3.5, color: "rgba(255, 243, 176, 0.85)" },
    { x: 560, y: 280, r: 2.5, color: "rgba(114, 239, 221, 0.8)" },
    { x: 725, y: 235, r: 3, color: "rgba(255, 215, 0, 0.9)" },
    { x: 810, y: 250, r: 2.5, color: "rgba(255, 243, 176, 0.9)" },
    { x: 400, y: 390, r: 2.2, color: "rgba(180, 240, 255, 0.75)" }
  ];

  particles.forEach((p) => {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Level configurations
const LEVEL_1_PLATFORMS = [
  { x: 30, y: 320, width: 285, height: 115 },
  { x: 525, y: 320, width: 345, height: 115 }
];

const LEVEL_2_PLATFORMS = [
  { x: 25, y: 330, width: 145, height: 34 },
  { x: 375, y: 330, width: 135, height: 34 },
  { x: 635, y: 290, width: 235, height: 34 }
];

const LEVEL_3_PLATFORMS = [
  { x: 30, y: 325, width: 130, height: 32 },
  { x: 370, y: 325, width: 130, height: 32 },
  { x: 720, y: 325, width: 150, height: 32 }
];

const LEVEL_4_PLATFORMS = [
  { x: 25, y: 325, width: 155, height: 110 },
  { x: 375, y: 325, width: 175, height: 110 },
  { x: 740, y: 325, width: 140, height: 110 }
];

const LEVEL_5_PLATFORMS = [
  { x: 20, y: 325, width: 105, height: 110 },
  { x: 265, y: 325, width: 110, height: 110 },
  { x: 520, y: 325, width: 110, height: 110 },
  { x: 775, y: 325, width: 105, height: 110 }
];

const LEVEL_6_PLATFORMS = [
  { x: 25, y: 325, baseY: 325, width: 145, height: 32, sinkable: false },
  { x: 365, y: 325, baseY: 325, width: 155, height: 32, sinkable: true, maxSinkY: 385 },
  { x: 715, y: 325, baseY: 325, width: 165, height: 32, sinkable: false }
];

const LEVEL_7_PLATFORMS = [
  { x: 25, y: 325, width: 150, height: 34 },
  { x: 370, y: 325, width: 155, height: 34 },
  { x: 720, y: 325, width: 160, height: 34 }
];

const LEVEL_8_PLATFORMS = [
  { x: 15, y: 340, width: 100, height: 28 },
  { x: 320, y: 340, width: 90, height: 28 },
  { x: 520, y: 285, width: 85, height: 28 },
  { x: 805, y: 285, width: 85, height: 28 }
];

const LEVEL_9_PLATFORMS = [
  { x: 20, y: 335, width: 120, height: 100 },
  { x: 330, y: 335, width: 105, height: 100 },
  { x: 540, y: 285, width: 100, height: 150 },
  { x: 790, y: 285, width: 100, height: 150 }
];

const LEVEL_10_PLATFORMS = [
  { x: 15, y: 340, width: 85, height: 95 },
  { x: 235, y: 340, width: 90, height: 95 },
  { x: 460, y: 340, width: 85, height: 95 },
  { x: 630, y: 285, width: 65, height: 150 },
  { x: 800, y: 285, width: 90, height: 150 }
];

// Level metadata for all 10 levels
const LEVELS = [
  { id: 1, name: "Forest Entrance", difficulty: "Easy", timer: null },
  { id: 2, name: "Mystic Cave", difficulty: "Medium", timer: 60 },
  { id: 3, name: "Crystal Valley", difficulty: "Hard", timer: 65 },
  { id: 4, name: "Goblin Village", difficulty: "Hard", timer: 75 },
  { id: 5, name: "Goblin Fortress", difficulty: "Very Hard", timer: 90 },
  { id: 6, name: "Haunted Swamp", difficulty: "Very Hard", timer: 100 },
  { id: 7, name: "Frozen Mountains", difficulty: "Expert", timer: 110 },
  { id: 8, name: "Sky Kingdom", difficulty: "Expert", timer: 120 },
  { id: 9, name: "Ancient Temple", difficulty: "Master", timer: 130 },
  { id: 10, name: "Shadow Kingdom", difficulty: "Final Boss", timer: 150 }
];

const STORAGE_KEY = "goblinBridgeHighestUnlockedLevel";
const LEVEL_RECORDS_KEY = "goblinBridgeLevelRecords";
const SETTINGS_KEY = "goblinBridgeSettings";

function loadSettings() {
  const defaults = {
    masterSound: true,
    musicEnabled: true,
    musicVolume: 0.7,
    sfxVolume: 0.8
  };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return {
          masterSound: typeof parsed.masterSound === "boolean" ? parsed.masterSound : defaults.masterSound,
          musicEnabled: typeof parsed.musicEnabled === "boolean" ? parsed.musicEnabled : defaults.musicEnabled,
          musicVolume:
            typeof parsed.musicVolume === "number" && parsed.musicVolume >= 0 && parsed.musicVolume <= 1
              ? parsed.musicVolume
              : defaults.musicVolume,
          sfxVolume:
            typeof parsed.sfxVolume === "number" && parsed.sfxVolume >= 0 && parsed.sfxVolume <= 1
              ? parsed.sfxVolume
              : defaults.sfxVolume
        };
      }
    }
  } catch (err) {
    // Fallback to defaults if localStorage is unavailable
  }
  return defaults;
}

function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    // Ignore storage errors
  }
}

const gameSettings = loadSettings();

function loadUnlockedProgress() {
  try {
    const saved = Number.parseInt(localStorage.getItem(STORAGE_KEY), 10);
    if (Number.isInteger(saved) && saved >= 1 && saved <= LEVELS.length) {
      return saved;
    }
  } catch (err) {
    // Ignore storage errors and default to Level 1
  }
  return 1;
}

function saveUnlockedProgress(level) {
  try {
    localStorage.setItem(STORAGE_KEY, String(level));
  } catch (err) {
    // Ignore storage errors
  }
}

function loadLevelRecords() {
  try {
    const raw = localStorage.getItem(LEVEL_RECORDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return parsed;
      }
    }
  } catch (err) {
    // Ignore storage errors
  }
  return {};
}

function saveLevelRecords(records) {
  try {
    localStorage.setItem(LEVEL_RECORDS_KEY, JSON.stringify(records));
  } catch (err) {
    // Ignore storage errors
  }
}

let currentLevel = 1;
let highestUnlockedLevel = loadUnlockedProgress();
const levelRecords = loadLevelRecords();
let platforms = [...LEVEL_1_PLATFORMS];

// Player state (x is horizontal center, y is bottom/feet position)
const player = {
  x: 135,
  y: 320,
  width: 24,
  height: 50,
  speed: 320, // pixels per second
  vx: 0,
  vy: 0,
  jumpForce: -560, // upward velocity in pixels per second
  gravity: 1000, // downward acceleration in pixels per second^2
  isOnGround: true
};

// Keyboard input state
const keys = {
  left: false,
  right: false
};

let isPreparingBridge = false;
let bridgePreviewLength = 0;
const MIN_BRIDGE_LENGTH = 210;
const MAX_BRIDGE_LENGTH = 280;
let activePlatformIndex = 0;
const placedBridges = [];

const PORTAL = { x: 775, y: 320, radiusX: 24, height: 64 };
let isLevelCompleted = false;
let isGameOver = false;
let isPaused = false;
let score = 0;
let lives = 3;
let timeLeft = 55;
let elapsedTime = 0;

// Level 2 moving cave obstacle and moving stone platform
const obstacles = [
  { x: 272, y: 295, baseY: 295, range: 60, speed: 2.0, phase: 0, radius: 13 }
];
const caveMovingPlatform = { x: 535, y: 310, width: 75, height: 22, baseY: 310, range: 26, speed: 1.6, prevY: 310 };

// Level 3 crystal obstacles (moving crystal shards + middle-platform crystal spike)
const crystalObstacles = [
  { x: 265, y: 305, baseY: 305, range: 68, speed: 3.0, phase: 0, radius: 14 },
  { x: 610, y: 305, baseY: 305, range: 72, speed: 3.3, phase: Math.PI, radius: 14 }
];
const crystalSpike = { x: 435, y: 325, halfWidth: 12, height: 22 };

// Level 4 goblin patrols and ground traps
const goblinPatrols = [
  { type: "ground", x: 460, y: 325, minX: 395, maxX: 530, vx: 85, radius: 13 },
  { type: "air", x: 645, y: 295, baseY: 295, range: 65, speed: 3.2, phase: 0, radius: 13 }
];
const villageTraps = [
  { x: 125, y: 325, halfWidth: 10, height: 12 },
  { x: 775, y: 325, halfWidth: 10, height: 12 }
];

// Level 5 fortress fireball sentinels and iron floor traps
const fortressObstacles = [
  { x: 195, y: 300, baseY: 300, range: 68, speed: 3.1, phase: 0, radius: 13 },
  { x: 447, y: 300, baseY: 300, range: 70, speed: 3.5, phase: Math.PI / 2, radius: 13 },
  { x: 702, y: 300, baseY: 300, range: 72, speed: 3.8, phase: Math.PI, radius: 13 }
];
const fortressTraps = [
  { x: 320, y: 325, halfWidth: 10, height: 12 },
  { x: 575, y: 325, halfWidth: 10, height: 12 }
];

// Level 6 moving swamp obstacles
const swampObstacles = [
  { x: 268, y: 300, baseY: 300, range: 65, speed: 2.9, phase: 0, radius: 13 },
  { x: 618, y: 300, baseY: 300, range: 68, speed: 3.2, phase: Math.PI, radius: 13 }
];

// Level 7 moving ice obstacles and falling snow hazards
const iceObstacles = [
  { x: 272, y: 300, baseY: 300, range: 66, speed: 3.1, phase: 0, radius: 13 },
  { x: 622, y: 300, baseY: 300, range: 68, speed: 3.4, phase: Math.PI, radius: 13 }
];
const fallingSnowballs = [
  { x: 225, y: -20, speed: 145, radius: 11 },
  { x: 450, y: -240, speed: 155, radius: 11 }
];

// Level 8 moving sky platform and gentle wind zones
const skyMovingPlatform = { x: 430, y: 312, width: 70, height: 22, baseY: 312, range: 32, speed: 1.8, prevY: 312 };
const skyWindZones = [
  { xStart: 130, xEnd: 305, forceX: 45 },
  { xStart: 620, xEnd: 790, forceX: -45 }
];

// Level 9 moving stone platform, timed floor traps, switch, and puzzle gate
const templeMovingPlatform = { x: 455, y: 310, width: 70, height: 24, baseY: 310, range: 30, speed: 1.9, prevY: 310 };
const templeTraps = [
  { x: 105, y: 335, halfWidth: 12, height: 14, phase: 0 },
  { x: 382, y: 335, halfWidth: 12, height: 14, phase: 1.8 }
];
const templeSwitch = { x: 565, y: 285, activated: false };
const templeGate = { x: 815, y: 225, width: 14, height: 60, isOpen: false };

// Level 10 moving shadow platform, timed traps, and Shadow Guardian boss
const shadowMovingPlatform = { x: 555, y: 312, width: 65, height: 22, baseY: 312, range: 30, speed: 2.1, prevY: 312 };
const shadowTraps = [
  { x: 280, y: 340, halfWidth: 11, height: 14, phase: 0 },
  { x: 502, y: 340, halfWidth: 11, height: 14, phase: 1.7 }
];
const shadowGuardian = { x: 748, y: 248, baseX: 748, baseY: 248, rangeX: 40, rangeY: 42, speed: 2.0, radius: 16 };

let isGameRunning = false;
let animationFrameId = null;
let lastTimestamp = 0;

function updateHud() {
  const levelInfo = LEVELS[currentLevel - 1];
  levelTitle.textContent = `Level ${currentLevel} - ${levelInfo.name}`;
  if (levelInfo.timer === null) {
    hudTimer.hidden = true;
  } else {
    hudTimer.hidden = false;
    hudTimer.textContent = `Time: ${Math.max(0, Math.ceil(timeLeft))}s`;
  }
  hudScore.textContent = `Score: ${score}`;
  const hearts = Array(Math.max(0, lives)).fill("♥").join(" ");
  hudLives.textContent = `Lives: ${hearts || "0"}`;
}

function resetPlayer(level = 1) {
  currentLevel = level;
  if (level === 1) {
    platforms = [...LEVEL_1_PLATFORMS];
    player.x = 135;
    player.y = 320;
    PORTAL.x = 775;
    PORTAL.y = 320;
    timeLeft = 55;
  } else if (level === 2) {
    platforms = [...LEVEL_2_PLATFORMS];
    player.x = 70;
    player.y = 330;
    PORTAL.x = 815;
    PORTAL.y = 290;
    timeLeft = 60;
    caveMovingPlatform.y = caveMovingPlatform.baseY;
    caveMovingPlatform.prevY = caveMovingPlatform.baseY;
  } else if (level === 3) {
    platforms = [...LEVEL_3_PLATFORMS];
    player.x = 80;
    player.y = 325;
    PORTAL.x = 815;
    PORTAL.y = 325;
    timeLeft = 65;
  } else if (level === 4) {
    platforms = [...LEVEL_4_PLATFORMS];
    player.x = 65;
    player.y = 325;
    PORTAL.x = 830;
    PORTAL.y = 325;
    timeLeft = 75;
    goblinPatrols[0].x = 460;
    goblinPatrols[0].vx = 85;
  } else if (level === 5) {
    platforms = [...LEVEL_5_PLATFORMS];
    player.x = 55;
    player.y = 325;
    PORTAL.x = 842;
    PORTAL.y = 325;
    timeLeft = 90;
  } else if (level === 6) {
    platforms = LEVEL_6_PLATFORMS.map((p) => ({ ...p }));
    player.x = 70;
    player.y = 325;
    PORTAL.x = 825;
    PORTAL.y = 325;
    timeLeft = 100;
  } else if (level === 7) {
    platforms = [...LEVEL_7_PLATFORMS];
    player.x = 70;
    player.y = 325;
    PORTAL.x = 825;
    PORTAL.y = 325;
    timeLeft = 110;
    fallingSnowballs[0].y = -20;
    fallingSnowballs[1].y = -240;
  } else if (level === 8) {
    platforms = [...LEVEL_8_PLATFORMS];
    player.x = 55;
    player.y = 340;
    PORTAL.x = 852;
    PORTAL.y = 285;
    timeLeft = 120;
    skyMovingPlatform.y = skyMovingPlatform.baseY;
    skyMovingPlatform.prevY = skyMovingPlatform.baseY;
  } else if (level === 9) {
    platforms = [...LEVEL_9_PLATFORMS];
    player.x = 55;
    player.y = 335;
    PORTAL.x = 855;
    PORTAL.y = 285;
    timeLeft = 130;
    templeMovingPlatform.y = templeMovingPlatform.baseY;
    templeMovingPlatform.prevY = templeMovingPlatform.baseY;
    templeSwitch.activated = false;
    templeGate.isOpen = false;
  } else {
    platforms = [...LEVEL_10_PLATFORMS];
    player.x = 45;
    player.y = 340;
    PORTAL.x = 852;
    PORTAL.y = 285;
    timeLeft = 150;
    shadowMovingPlatform.y = shadowMovingPlatform.baseY;
    shadowMovingPlatform.prevY = shadowMovingPlatform.baseY;
    shadowGuardian.x = shadowGuardian.baseX;
    shadowGuardian.y = shadowGuardian.baseY;
  }

  player.vx = 0;
  player.vy = 0;
  player.isOnGround = true;

  keys.left = false;
  keys.right = false;
  isPreparingBridge = false;
  bridgePreviewLength = 0;
  activePlatformIndex = 0;
  placedBridges.length = 0;
  isLevelCompleted = false;
  isGameOver = false;
  isPaused = false;
  hasPlayedFallSound = false;
  footstepTimer = 0;
  lives = 3;
  elapsedTime = 0;
  if (level === 1) {
    score = 0;
  }

  if (levelCompleteModal) {
    levelCompleteModal.hidden = true;
  }
  if (gameOverModal) {
    gameOverModal.hidden = true;
  }
  if (pauseModal) {
    pauseModal.hidden = true;
  }
  updateHud();
}

function resolveSurfaceCollisions(prevBottom, halfWidth) {
  let landingSurfaces = [...platforms, ...placedBridges];
  if (currentLevel === 2) {
    landingSurfaces = [...platforms, ...placedBridges, caveMovingPlatform];
  } else if (currentLevel === 8) {
    landingSurfaces = [...platforms, ...placedBridges, skyMovingPlatform];
  } else if (currentLevel === 9) {
    landingSurfaces = [...platforms, ...placedBridges, templeMovingPlatform];
  } else if (currentLevel === 10) {
    landingSurfaces = [...platforms, ...placedBridges, shadowMovingPlatform];
  }

  for (let i = 0; i < landingSurfaces.length; i++) {
    const surface = landingSurfaces[i];
    const playerLeft = player.x - halfWidth;
    const playerRight = player.x + halfWidth;
    const playerBottom = player.y;
    const surfaceTop = surface.y;

    const withinSurfaceX = playerRight > surface.x && playerLeft < surface.x + surface.width;
    const fallingOntoTop = player.vy >= 0 && prevBottom <= surfaceTop + 6 && playerBottom >= surfaceTop;

    if (withinSurfaceX && fallingOntoTop) {
      player.y = surfaceTop;
      player.vy = 0;
      player.isOnGround = true;
      if (i < platforms.length) {
        activePlatformIndex = i;
      }
      return;
    }
  }
}

function getRequiredBridgeLength() {
  if (currentLevel === 1) {
    return MIN_BRIDGE_LENGTH;
  }
  if (currentLevel === 2) {
    return activePlatformIndex === 0 ? 205 : 9999;
  }
  if (currentLevel === 8) {
    if (activePlatformIndex === 0) return 205;
    if (activePlatformIndex === 2) return 200;
    return 9999;
  }
  if (currentLevel === 9) {
    if (activePlatformIndex === 0) return 190;
    if (activePlatformIndex === 2) return 150;
    return 9999;
  }
  if (currentLevel === 10) {
    if (activePlatformIndex === 0 || activePlatformIndex === 1) return 135;
    if (activePlatformIndex === 3) return 105;
    return 9999;
  }
  const current = platforms[activePlatformIndex];
  const next = platforms[activePlatformIndex + 1];
  return next ? next.x - (current.x + current.width) : 9999;
}

function getMaxBridgeLength() {
  if (currentLevel === 1) return MAX_BRIDGE_LENGTH;
  if (currentLevel === 2) return 245;
  if (currentLevel === 3) return 260;
  if (currentLevel === 4) return 240;
  if (currentLevel === 5) return 185;
  if (currentLevel === 8) return 245;
  if (currentLevel === 9) return 230;
  if (currentLevel === 10) return 175;
  return 240;
}

function getBridgeStartX(length) {
  const p = platforms[activePlatformIndex];
  if (currentLevel === 1) {
    return activePlatformIndex === 0 ? p.x + p.width : p.x - length;
  }
  return p.x + p.width;
}

function calculateStars(level, remainingLives, remainingTime) {
  if (level === 1) {
    if (remainingLives === 3 && placedBridges.length > 0) return 3;
    if (remainingLives >= 2) return 2;
    return 1;
  }
  const totalTime = LEVELS[level - 1].timer || 60;
  const timeRatio = remainingTime / totalTime;
  if (remainingLives === 3 && timeRatio >= 0.45) return 3;
  if (remainingLives >= 2 && timeRatio >= 0.2) return 2;
  return 1;
}

function renderCompletionStars(earnedStars) {
  starRatingDisplay.innerHTML = "";
  for (let i = 1; i <= 3; i++) {
    const star = document.createElement("span");
    star.className = i <= earnedStars ? "star-icon earned" : "star-icon";
    star.textContent = i <= earnedStars ? "★" : "☆";
    star.style.animationDelay = `${i * 0.14}s`;
    starRatingDisplay.appendChild(star);
  }
}

function checkPortalReached() {
  if (isLevelCompleted) return;

  const halfWidth = player.width / 2;
  const overlapsPortalX =
    player.x + halfWidth > PORTAL.x - PORTAL.radiusX &&
    player.x - halfWidth < PORTAL.x + PORTAL.radiusX;
  const overlapsPortalY =
    player.y > PORTAL.y - PORTAL.height &&
    player.y - player.height < PORTAL.y;

  if (overlapsPortalX && overlapsPortalY) {
    isLevelCompleted = true;
    keys.left = false;
    keys.right = false;
    isPreparingBridge = false;
    bridgePreviewLength = 0;

    if (currentLevel < LEVELS.length) {
      const nextUnlocked = Math.max(highestUnlockedLevel, currentLevel + 1);
      if (nextUnlocked !== highestUnlockedLevel) {
        highestUnlockedLevel = nextUnlocked;
        saveUnlockedProgress(highestUnlockedLevel);
      }
    }

    const timeBonus = currentLevel >= 2 ? Math.max(0, Math.ceil(timeLeft)) * 2 : 0;
    const bridgeBonus = placedBridges.length > 0 ? 50 : 0;
    const livesBonus = lives * 25;
    const levelScore = 100 + bridgeBonus + livesBonus + timeBonus;
    score += levelScore;
    updateHud();

    const earnedStars = calculateStars(currentLevel, lives, timeLeft);
    const prevRecord = levelRecords[currentLevel] || { bestScore: 0, bestStars: 0 };
    levelRecords[currentLevel] = {
      bestScore: Math.max(prevRecord.bestScore, levelScore),
      bestStars: Math.max(prevRecord.bestStars, earnedStars)
    };
    saveLevelRecords(levelRecords);
    renderLevelSelect();

    if (currentLevel === LEVELS.length) {
      completionTitle.textContent = "FINAL VICTORY! ALL 10 LEVELS COMPLETED!";
      completionMessageText.textContent = "You conquered Shadow Kingdom and saved the realm!";
    } else {
      completionTitle.textContent = `LEVEL ${currentLevel} COMPLETED!`;
      completionMessageText.textContent = "You reached the Golden Portal safely!";
    }

    renderCompletionStars(earnedStars);
    levelScoreText.textContent = `Level Score: +${levelScore} (Best: ${levelRecords[currentLevel].bestScore})`;
    finalScoreText.textContent = `Total Score: ${score}`;
    if (currentLevel >= 2) {
      remainingTimeText.hidden = false;
      remainingTimeText.textContent = `Remaining Time: ${Math.max(0, Math.ceil(timeLeft))}s`;
    } else {
      remainingTimeText.hidden = true;
    }
    nextLevelButton.hidden = currentLevel >= LEVELS.length;
    levelCompleteModal.hidden = false;
    stopBgMusic();
    playWinSound();
    startCelebration();
  }
}

function respawnActiveLevelPlayer() {
  if (currentLevel === 2) {
    player.x = 70;
  } else if (currentLevel === 3) {
    player.x = 80;
  } else if (currentLevel === 4) {
    player.x = 65;
  } else if (currentLevel === 5 || currentLevel === 8 || currentLevel === 9) {
    player.x = 55;
  } else if (currentLevel === 10) {
    player.x = 45;
  } else {
    player.x = 70;
    for (const p of platforms) {
      if (p.sinkable) {
        p.y = p.baseY;
      }
    }
  }
  player.y = platforms[0].y;
  player.vx = 0;
  player.vy = 0;
  player.isOnGround = true;
  hasPlayedFallSound = false;
  footstepTimer = 0;
  keys.left = false;
  keys.right = false;
  isPreparingBridge = false;
  bridgePreviewLength = 0;
}

function getTempleTrapState(trap) {
  const cycle = (elapsedTime + trap.phase) % 3.6;
  if (cycle < 1.8) return "safe";
  if (cycle < 2.7) return "warning";
  return "active";
}

function triggerGameOver(message) {
  isGameOver = true;
  keys.left = false;
  keys.right = false;
  isPreparingBridge = false;
  bridgePreviewLength = 0;
  stopBgMusic();
  playGameOverSound();
  gameOverMessage.textContent = message || "Oops! All Lives Lost! Don't give up. Try again!";
  gameOverModal.hidden = false;
}

function checkLevelHazards() {
  if (isLevelCompleted || isGameOver) return;

  // Beginner-friendly safety respawn in Level 1 without losing lives
  if (currentLevel === 1) {
    if (player.y >= 435) {
      player.x = 135;
      player.y = 320;
      player.vx = 0;
      player.vy = 0;
      player.isOnGround = true;
      hasPlayedFallSound = false;
    }
    return;
  }

  let hitHazard = player.y >= 435;
  const halfWidth = player.width / 2;
  const playerCenterY = player.y - player.height / 2;

  if (!hitHazard && (currentLevel === 2 || currentLevel === 3)) {
    const activeObstacles = currentLevel === 2 ? obstacles : crystalObstacles;
    for (const obs of activeObstacles) {
      const dx = player.x - obs.x;
      const dy = playerCenterY - obs.y;
      if (Math.hypot(dx, dy) < obs.radius + halfWidth) {
        hitHazard = true;
        break;
      }
    }
  }

  // Stationary crystal spike on Level 3's middle platform
  if (!hitHazard && currentLevel === 3) {
    const overlapsSpikeX =
      player.x + halfWidth > crystalSpike.x - crystalSpike.halfWidth &&
      player.x - halfWidth < crystalSpike.x + crystalSpike.halfWidth;
    const overlapsSpikeY = player.y > crystalSpike.y - crystalSpike.height && player.y - player.height < crystalSpike.y;
    if (overlapsSpikeX && overlapsSpikeY) {
      hitHazard = true;
    }
  }

  // Level 4 moving goblin patrols and ground traps (fair hitboxes)
  if (!hitHazard && currentLevel === 4) {
    for (const g of goblinPatrols) {
      const gCenterY = g.type === "ground" ? g.y - 16 : g.y;
      const dx = player.x - g.x;
      const dy = playerCenterY - gCenterY;
      if (Math.hypot(dx, dy) < g.radius + halfWidth - 3) {
        hitHazard = true;
        break;
      }
    }

    if (!hitHazard) {
      for (const t of villageTraps) {
        const overlapsTrapX =
          player.x + halfWidth - 3 > t.x - t.halfWidth &&
          player.x - halfWidth + 3 < t.x + t.halfWidth;
        const overlapsTrapY = player.y > t.y - t.height && player.y - player.height < t.y;
        if (overlapsTrapX && overlapsTrapY) {
          hitHazard = true;
          break;
        }
      }
    }
  }

  // Level 5 moving fireball sentinels and iron floor traps
  if (!hitHazard && currentLevel === 5) {
    for (const obs of fortressObstacles) {
      const dx = player.x - obs.x;
      const dy = playerCenterY - obs.y;
      if (Math.hypot(dx, dy) < obs.radius + halfWidth - 3) {
        hitHazard = true;
        break;
      }
    }

    if (!hitHazard) {
      for (const t of fortressTraps) {
        const overlapsTrapX =
          player.x + halfWidth - 3 > t.x - t.halfWidth &&
          player.x - halfWidth + 3 < t.x + t.halfWidth;
        const overlapsTrapY = player.y > t.y - t.height && player.y - player.height < t.y;
        if (overlapsTrapX && overlapsTrapY) {
          hitHazard = true;
          break;
        }
      }
    }
  }

  // Level 6 moving swamp obstacles
  if (!hitHazard && currentLevel === 6) {
    for (const obs of swampObstacles) {
      const dx = player.x - obs.x;
      const dy = playerCenterY - obs.y;
      if (Math.hypot(dx, dy) < obs.radius + halfWidth - 3) {
        hitHazard = true;
        break;
      }
    }
  }

  // Level 7 moving ice obstacles and falling snowballs
  if (!hitHazard && currentLevel === 7) {
    for (const obs of iceObstacles) {
      const dx = player.x - obs.x;
      const dy = playerCenterY - obs.y;
      if (Math.hypot(dx, dy) < obs.radius + halfWidth - 3) {
        hitHazard = true;
        break;
      }
    }

    if (!hitHazard) {
      for (const sb of fallingSnowballs) {
        const dx = player.x - sb.x;
        const dy = playerCenterY - sb.y;
        if (Math.hypot(dx, dy) < sb.radius + halfWidth - 3) {
          hitHazard = true;
          break;
        }
      }
    }
  }

  // Level 9 hidden floor traps (damage only when active)
  if (!hitHazard && currentLevel === 9) {
    for (const trap of templeTraps) {
      if (getTempleTrapState(trap) === "active") {
        const overlapsTrapX =
          player.x + halfWidth - 3 > trap.x - trap.halfWidth &&
          player.x - halfWidth + 3 < trap.x + trap.halfWidth;
        const overlapsTrapY = player.y > trap.y - trap.height && player.y - player.height < trap.y;
        if (overlapsTrapX && overlapsTrapY) {
          hitHazard = true;
          break;
        }
      }
    }
  }

  // Level 10 timed shadow traps and Shadow Guardian
  if (!hitHazard && currentLevel === 10) {
    const dx = player.x - shadowGuardian.x;
    const dy = playerCenterY - shadowGuardian.y;
    if (Math.hypot(dx, dy) < shadowGuardian.radius + halfWidth - 3) {
      hitHazard = true;
    }

    if (!hitHazard) {
      for (const trap of shadowTraps) {
        if (getTempleTrapState(trap) === "active") {
          const overlapsTrapX =
            player.x + halfWidth - 3 > trap.x - trap.halfWidth &&
            player.x - halfWidth + 3 < trap.x + trap.halfWidth;
          const overlapsTrapY = player.y > trap.y - trap.height && player.y - player.height < trap.y;
          if (overlapsTrapX && overlapsTrapY) {
            hitHazard = true;
            break;
          }
        }
      }
    }
  }

  if (hitHazard) {
    lives -= 1;
    updateHud();
    if (lives > 0) {
      playDefeatSound();
      respawnActiveLevelPlayer();
    } else {
      triggerGameOver("Oops! All Lives Lost! Don't give up. Try again!");
    }
  }
}

function updatePlayer(dt) {
  if (isLevelCompleted || isGameOver) return;

  const halfWidth = player.width / 2;
  const firstPlatform = platforms[0];
  const lastPlatform = platforms[platforms.length - 1];

  const prevX = player.x;
  const onFirstPlatform =
    player.isOnGround &&
    player.y === firstPlatform.y &&
    prevX + halfWidth > firstPlatform.x &&
    prevX - halfWidth < firstPlatform.x + firstPlatform.width;
  const onLastPlatform =
    player.isOnGround &&
    player.y === lastPlatform.y &&
    prevX + halfWidth > lastPlatform.x &&
    prevX - halfWidth < lastPlatform.x + lastPlatform.width;

  // 1. Horizontal movement (slippery ice physics only in Level 7)
  let direction = 0;
  if (keys.left && !keys.right) {
    direction = -1;
  } else if (keys.right && !keys.left) {
    direction = 1;
  }

  if (currentLevel === 7) {
    const targetVx = direction * player.speed;
    if (direction !== 0) {
      const accel = 950 * dt;
      if (player.vx < targetVx) {
        player.vx = Math.min(player.vx + accel, targetVx);
      } else if (player.vx > targetVx) {
        player.vx = Math.max(player.vx - accel, targetVx);
      }
    } else {
      const friction = (player.isOnGround ? 520 : 260) * dt;
      if (player.vx > 0) {
        player.vx = Math.max(0, player.vx - friction);
      } else if (player.vx < 0) {
        player.vx = Math.min(0, player.vx + friction);
      }
    }
    player.x += player.vx * dt;
  } else {
    let windOffset = 0;
    if (currentLevel === 8) {
      for (const wz of skyWindZones) {
        if (player.x >= wz.xStart && player.x <= wz.xEnd) {
          windOffset = wz.forceX;
          break;
        }
      }
    }
    player.x += (direction * player.speed + windOffset) * dt;
  }

  // Prevent walking off the outer edges when standing on the outer platforms
  if (onFirstPlatform && player.x < firstPlatform.x + halfWidth) {
    player.x = firstPlatform.x + halfWidth;
    player.vx = 0;
  }
  if (onLastPlatform && player.x > lastPlatform.x + lastPlatform.width - halfWidth) {
    player.x = lastPlatform.x + lastPlatform.width - halfWidth;
    player.vx = 0;
  }

  // Keep the player's full drawn body (hat/shadow on left, staff orb on right) inside the canvas
  const leftMargin = 16;
  const rightMargin = 21;
  if (player.x < leftMargin) {
    player.x = leftMargin;
  } else if (player.x > canvas.width - rightMargin) {
    player.x = canvas.width - rightMargin;
  }

  // Resolve horizontal collisions against platform sides
  for (const p of platforms) {
    const playerLeft = player.x - halfWidth;
    const playerRight = player.x + halfWidth;
    const playerTop = player.y - player.height;
    const playerBottom = player.y;

    const overlapsX = playerRight > p.x && playerLeft < p.x + p.width;
    const overlapsY = playerBottom > p.y && playerTop < p.y + p.height;

    if (overlapsX && overlapsY) {
      if (prevX + halfWidth <= p.x) {
        player.x = p.x - halfWidth;
      } else if (prevX - halfWidth >= p.x + p.width) {
        player.x = p.x + p.width + halfWidth;
      }
    }
  }

  // Block player at Level 9 puzzle gate until the rune switch is activated
  if (currentLevel === 9 && !templeGate.isOpen) {
    const overlapsGateX =
      player.x + halfWidth > templeGate.x &&
      player.x - halfWidth < templeGate.x + templeGate.width;
    const overlapsGateY =
      player.y > templeGate.y &&
      player.y - player.height < templeGate.y + templeGate.height;
    if (overlapsGateX && overlapsGateY && prevX + halfWidth <= templeGate.x) {
      player.x = templeGate.x - halfWidth;
    }
  }

  // 2. Vertical movement & gravity
  const prevBottom = player.y;
  player.vy += player.gravity * dt;
  player.y += player.vy * dt;
  player.isOnGround = false;

  // Resolve vertical landing on platforms and all placed bridges when falling from above
  resolveSurfaceCollisions(prevBottom, halfWidth);

  if (player.isOnGround) {
    hasPlayedFallSound = false;
  } else if (player.vy > 140 && !hasPlayedFallSound) {
    hasPlayedFallSound = true;
    playFallSound();
  }

  // Running footsteps while moving on ground
  if (player.isOnGround && direction !== 0) {
    footstepTimer -= dt;
    if (footstepTimer <= 0) {
      playFootstepSound();
      footstepTimer = 0.24;
    }
  } else {
    footstepTimer = 0;
  }

  // Update bridge preview length smoothly while E is held
  if (isPreparingBridge) {
    const noBridgeHere =
      (currentLevel === 2 && activePlatformIndex !== 0) ||
      (currentLevel >= 3 && currentLevel <= 7 && activePlatformIndex >= platforms.length - 1) ||
      ((currentLevel === 8 || currentLevel === 9) &&
        (activePlatformIndex === 1 || activePlatformIndex >= platforms.length - 1)) ||
      (currentLevel === 10 &&
        (activePlatformIndex === 2 || activePlatformIndex >= platforms.length - 1));
    if (noBridgeHere) {
      bridgePreviewLength = 0;
    } else {
      bridgePreviewLength = Math.min(bridgePreviewLength + 200 * dt, getMaxBridgeLength());
    }
  } else {
    bridgePreviewLength = 0;
  }

  // Activate Level 9 rune switch when touched
  if (currentLevel === 9 && !templeSwitch.activated) {
    if (Math.abs(player.x - templeSwitch.x) < 22 && Math.abs(player.y - templeSwitch.y) < 22) {
      templeSwitch.activated = true;
      templeGate.isOpen = true;
    }
  }

  // Keep player within the bottom canvas boundary (without allowing mid-water jumps)
  if (player.y > canvas.height) {
    player.y = canvas.height;
    player.vy = 0;
  }

  checkLevelHazards();
  checkPortalReached();
}

// Place a permanent wooden bridge if the preview reaches the next platform
function placeBridge() {
  if (bridgePreviewLength >= getRequiredBridgeLength()) {
    const p = platforms[activePlatformIndex];
    const startX = getBridgeStartX(bridgePreviewLength);
    placedBridges.push({
      x: startX,
      y: p.y,
      width: bridgePreviewLength,
      height: 14
    });
    score += 25;
    updateHud();
  }
  isPreparingBridge = false;
  bridgePreviewLength = 0;
}

// Draw all placed wooden bridges
function drawPlacedBridges() {
  for (const b of placedBridges) {
    // Subtle drop shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.fillRect(b.x, b.y + 4, b.width, b.height);

    // Main wooden plank body
    ctx.fillStyle = "#7f4f24";
    ctx.fillRect(b.x, b.y, b.width, b.height);

    // Top highlight
    ctx.fillStyle = "#9c6644";
    ctx.fillRect(b.x, b.y, b.width, 4);

    // Vertical plank dividers
    ctx.strokeStyle = "#582f0e";
    ctx.lineWidth = 2;
    for (let plankX = b.x + 24; plankX < b.x + b.width; plankX += 24) {
      ctx.beginPath();
      ctx.moveTo(plankX, b.y);
      ctx.lineTo(plankX, b.y + b.height);
      ctx.stroke();
    }
  }
}

// Draw a simple wooden bridge preview near the edge of the current platform
function drawBridgePreview() {
  if (!isPreparingBridge || bridgePreviewLength <= 0) return;

  const p = platforms[activePlatformIndex];
  const plankHeight = 14;
  const startX = getBridgeStartX(bridgePreviewLength);
  const startY = p.y;

  ctx.save();
  ctx.globalAlpha = 0.78;

  // Wooden plank preview
  ctx.fillStyle = "#9c6644";
  ctx.fillRect(startX, startY, bridgePreviewLength, plankHeight);

  // Dashed outline turns green once the bridge reaches the next platform
  ctx.strokeStyle = bridgePreviewLength >= getRequiredBridgeLength() ? "#70e000" : "#f4c430";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.strokeRect(startX, startY, bridgePreviewLength, plankHeight);

  ctx.restore();
}

// Level 2 waterfalls, floating grassy platforms, river rocks, and moving obstacles
function drawWaterfalls() {
  const falls = [
    { x: 250, width: 32 },
    { x: 640, width: 38 }
  ];

  for (const f of falls) {
    const fallGrad = ctx.createLinearGradient(f.x, 235, f.x, 432);
    fallGrad.addColorStop(0, "rgba(180, 240, 255, 0.75)");
    fallGrad.addColorStop(1, "rgba(72, 202, 228, 0.85)");
    ctx.fillStyle = fallGrad;
    ctx.fillRect(f.x, 235, f.width, 197);

    // Foam splash at the river base
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    ctx.beginPath();
    ctx.ellipse(f.x + f.width / 2, 432, f.width * 0.75, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFloatingPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.beginPath();
  ctx.ellipse(x + width / 2, y + height + 8, width * 0.45, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rocky underside
  ctx.fillStyle = "#4a5759";
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 12);
  ctx.lineTo(x + width - 6, y + 12);
  ctx.lineTo(x + width - 20, y + height);
  ctx.lineTo(x + 20, y + height);
  ctx.closePath();
  ctx.fill();

  // Wooden rim
  ctx.fillStyle = "#7f4f24";
  ctx.fillRect(x, y + 6, width, 10);

  // Lush grass top
  ctx.fillStyle = "#38b000";
  ctx.fillRect(x - 3, y, width + 6, 8);
  ctx.fillStyle = "#70e000";
  for (let gx = x; gx < x + width; gx += 16) {
    ctx.beginPath();
    ctx.arc(gx + 6, y + 6, 5, 0, Math.PI);
    ctx.fill();
  }
}

function drawRiverRocks() {
  drawRock(230, 434, 1.5);
  drawRock(320, 436, 1.2);
  drawRock(560, 435, 1.4);
  drawRock(660, 434, 1.1);
}

function drawObstacles() {
  for (const obs of obstacles) {
    // Wing silhouettes
    ctx.fillStyle = "#3c096c";
    ctx.beginPath();
    ctx.moveTo(obs.x - 10, obs.y);
    ctx.lineTo(obs.x - 24, obs.y - 10);
    ctx.lineTo(obs.x - 18, obs.y + 6);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(obs.x + 10, obs.y);
    ctx.lineTo(obs.x + 24, obs.y - 10);
    ctx.lineTo(obs.x + 18, obs.y + 6);
    ctx.closePath();
    ctx.fill();

    // Goblin spirit body
    ctx.fillStyle = "#9d0208";
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
    ctx.fill();

    // Glowing eyes
    ctx.fillStyle = "#ffd166";
    ctx.beginPath();
    ctx.arc(obs.x - 4, obs.y - 2, 2.5, 0, Math.PI * 2);
    ctx.arc(obs.x + 4, obs.y - 2, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Level 3 Crystal Cave visuals
function drawCrystalCluster(x, y, scale, primaryColor, glowColor, pointDown = false) {
  const dir = pointDown ? 1 : -1;

  const glow = ctx.createRadialGradient(x, y + dir * 16 * scale, 2, x, y + dir * 16 * scale, 34 * scale);
  glow.addColorStop(0, glowColor);
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y + dir * 16 * scale, 34 * scale, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = primaryColor;
  const shards = [
    { dx: -10, w: 8, h: 24 },
    { dx: 0, w: 10, h: 36 },
    { dx: 10, w: 8, h: 20 }
  ];
  for (const s of shards) {
    ctx.beginPath();
    ctx.moveTo(x + (s.dx - s.w / 2) * scale, y);
    ctx.lineTo(x + s.dx * scale, y + dir * s.h * scale);
    ctx.lineTo(x + (s.dx + s.w / 2) * scale, y);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCaveBackground() {
  const caveGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  caveGrad.addColorStop(0, "#0b0718");
  caveGrad.addColorStop(0.55, "#1a1033");
  caveGrad.addColorStop(1, "#0f0921");
  ctx.fillStyle = caveGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Distant rocky cave arch & stalactites
  ctx.fillStyle = "#140c29";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(900, 0);
  ctx.lineTo(900, 80);
  ctx.lineTo(810, 42);
  ctx.lineTo(740, 110);
  ctx.lineTo(650, 48);
  ctx.lineTo(540, 95);
  ctx.lineTo(430, 38);
  ctx.lineTo(310, 105);
  ctx.lineTo(200, 45);
  ctx.lineTo(100, 92);
  ctx.lineTo(0, 55);
  ctx.closePath();
  ctx.fill();

  // Glowing ceiling and background crystals
  drawCrystalCluster(115, 68, 0.9, "#4cc9f0", "rgba(76, 201, 240, 0.45)", true);
  drawCrystalCluster(310, 82, 0.85, "#9d4edd", "rgba(157, 78, 221, 0.45)", true);
  drawCrystalCluster(540, 74, 0.95, "#4cc9f0", "rgba(76, 201, 240, 0.45)", true);
  drawCrystalCluster(740, 86, 0.9, "#9d4edd", "rgba(157, 78, 221, 0.45)", true);

  // Dark subterranean cavern pool at bottom
  const poolGrad = ctx.createLinearGradient(0, 432, 0, canvas.height);
  poolGrad.addColorStop(0, "#240046");
  poolGrad.addColorStop(1, "#10002b");
  ctx.fillStyle = poolGrad;
  ctx.fillRect(0, 432, canvas.width, 68);
}

function drawRockyPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(x + 4, y + 6, width, height);

  const rockGrad = ctx.createLinearGradient(x, y, x, y + height);
  rockGrad.addColorStop(0, "#4a4e69");
  rockGrad.addColorStop(1, "#22223b");
  ctx.fillStyle = rockGrad;
  ctx.fillRect(x, y, width, height);

  // Crystal-lit top rim
  ctx.fillStyle = "#7b2cbf";
  ctx.fillRect(x, y, width, 6);
  ctx.fillStyle = "#4cc9f0";
  ctx.fillRect(x, y, width, 2);
}

function drawCrystalValleyBackground() {
  // Calm fantasy valley sky using soft teal, light blue, muted purple, and dark stone
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#1d273b");
  skyGrad.addColorStop(0.55, "#324b66");
  skyGrad.addColorStop(1, "#537a8c");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft distant valley hills in muted purple-slate
  ctx.fillStyle = "#3f3b5c";
  ctx.beginPath();
  ctx.moveTo(0, 435);
  ctx.quadraticCurveTo(180, 260, 380, 370);
  ctx.quadraticCurveTo(590, 240, 900, 355);
  ctx.lineTo(900, 435);
  ctx.closePath();
  ctx.fill();

  // Closer dark stone valley ridge
  ctx.fillStyle = "#2b2d42";
  ctx.beginPath();
  ctx.moveTo(0, 435);
  ctx.quadraticCurveTo(230, 325, 470, 400);
  ctx.quadraticCurveTo(700, 300, 900, 395);
  ctx.lineTo(900, 435);
  ctx.closePath();
  ctx.fill();

  // A few glowing background crystals (uncluttered, soft teal & muted purple)
  drawCrystalCluster(120, 435, 0.95, "#72efdd", "rgba(114, 239, 221, 0.35)", false);
  drawCrystalCluster(455, 435, 0.85, "#8e7dbe", "rgba(142, 125, 190, 0.35)", false);
  drawCrystalCluster(760, 435, 0.95, "#90e0ef", "rgba(144, 224, 239, 0.35)", false);

  // Calm valley stream at the bottom
  const streamGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  streamGrad.addColorStop(0, "#48bfe3");
  streamGrad.addColorStop(1, "#1f3a52");
  ctx.fillStyle = streamGrad;
  ctx.fillRect(0, 435, canvas.width, 65);
}

function drawCrystalValleyPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(x + 4, y + 6, width, height);

  // Dark stone body
  const stoneGrad = ctx.createLinearGradient(x, y, x, y + height);
  stoneGrad.addColorStop(0, "#3d405b");
  stoneGrad.addColorStop(1, "#232538");
  ctx.fillStyle = stoneGrad;
  ctx.fillRect(x, y, width, height);

  // Clear soft-teal & light-blue top rim
  ctx.fillStyle = "#56cfe1";
  ctx.fillRect(x, y, width, 5);
  ctx.fillStyle = "#90e0ef";
  ctx.fillRect(x, y, width, 2);
}

function drawCrystalObstacles() {
  // Moving glowing crystal shards in the two gaps
  for (const obs of crystalObstacles) {
    const glow = ctx.createRadialGradient(obs.x, obs.y, 2, obs.x, obs.y, 26);
    glow.addColorStop(0, "rgba(76, 201, 240, 0.75)");
    glow.addColorStop(1, "rgba(76, 201, 240, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#9d4edd";
    ctx.beginPath();
    ctx.moveTo(obs.x, obs.y - obs.radius - 4);
    ctx.lineTo(obs.x + obs.radius, obs.y);
    ctx.lineTo(obs.x, obs.y + obs.radius + 4);
    ctx.lineTo(obs.x - obs.radius, obs.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#4cc9f0";
    ctx.beginPath();
    ctx.moveTo(obs.x, obs.y - obs.radius + 2);
    ctx.lineTo(obs.x + obs.radius * 0.45, obs.y);
    ctx.lineTo(obs.x, obs.y + obs.radius - 2);
    ctx.lineTo(obs.x - obs.radius * 0.45, obs.y);
    ctx.closePath();
    ctx.fill();
  }

  // Stationary spiked crystal cluster on Level 3's middle platform
  drawCrystalCluster(crystalSpike.x, crystalSpike.y, 0.72, "#ff4d6d", "rgba(255, 77, 109, 0.5)", false);
}

// Level 4 Goblin Village visuals
function drawVillageHut(x, groundY, width, height) {
  // Wooden hut body
  ctx.fillStyle = "#582f0e";
  ctx.fillRect(x, groundY - height, width, height);

  // Timber framing
  ctx.strokeStyle = "#3d1e08";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, groundY - height, width, height);

  // Peaked thatched roof
  ctx.fillStyle = "#7f4f24";
  ctx.beginPath();
  ctx.moveTo(x - 10, groundY - height);
  ctx.lineTo(x + width / 2, groundY - height - 32);
  ctx.lineTo(x + width + 10, groundY - height);
  ctx.closePath();
  ctx.fill();

  // Warm glowing hut window
  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.arc(x + width * 0.65, groundY - height * 0.55, 8, 0, Math.PI * 2);
  ctx.fill();

  // Wooden door
  ctx.fillStyle = "#3d1e08";
  ctx.fillRect(x + 10, groundY - 28, 16, 28);
}

function drawLanternPost(x, groundY) {
  ctx.strokeStyle = "#4a2c11";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.lineTo(x, groundY - 48);
  ctx.lineTo(x + 12, groundY - 48);
  ctx.stroke();

  const glow = ctx.createRadialGradient(x + 12, groundY - 40, 2, x + 12, groundY - 40, 28);
  glow.addColorStop(0, "rgba(255, 209, 102, 0.85)");
  glow.addColorStop(1, "rgba(255, 209, 102, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x + 12, groundY - 40, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffbe0b";
  ctx.fillRect(x + 8, groundY - 45, 8, 10);
}

function drawFence(startX, groundY, width) {
  ctx.fillStyle = "#6b4226";
  ctx.fillRect(startX, groundY - 14, width, 4);
  for (let fx = startX; fx <= startX + width; fx += 14) {
    ctx.fillRect(fx, groundY - 22, 4, 22);
  }
}

function drawGoblinVillageBackground() {
  const duskGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  duskGrad.addColorStop(0, "#1c162e");
  duskGrad.addColorStop(0.55, "#3b243b");
  duskGrad.addColorStop(1, "#5c3448");
  ctx.fillStyle = duskGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft dusk moon
  ctx.fillStyle = "rgba(255, 238, 180, 0.85)";
  ctx.beginPath();
  ctx.arc(760, 82, 26, 0, Math.PI * 2);
  ctx.fill();

  drawMountains();
  drawForestLayer();

  // Village moat / dark river
  const moatGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  moatGrad.addColorStop(0, "#184e77");
  moatGrad.addColorStop(1, "#0b2538");
  ctx.fillStyle = moatGrad;
  ctx.fillRect(0, 435, canvas.width, 65);
}

function drawVillageDecorations() {
  // Huts, fences, and lanterns on platforms
  drawFence(35, 325, 60);
  drawLanternPost(165, 325);

  drawVillageHut(410, 325, 76, 56);
  drawFence(492, 325, 48);
  drawLanternPost(390, 325);

  drawVillageHut(748, 325, 60, 48);
  drawLanternPost(746, 325);
}

function drawGoblinVillageHazards() {
  // Ground spike traps
  for (const t of villageTraps) {
    ctx.fillStyle = "#adb5bd";
    for (let sx = -8; sx <= 8; sx += 8) {
      ctx.beginPath();
      ctx.moveTo(t.x + sx - 4, t.y);
      ctx.lineTo(t.x + sx, t.y - t.height);
      ctx.lineTo(t.x + sx + 4, t.y);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Moving goblin patrols
  for (const g of goblinPatrols) {
    const gy = g.type === "ground" ? g.y - 16 : g.y;

    if (g.type === "air") {
      ctx.fillStyle = "#3c096c";
      ctx.beginPath();
      ctx.moveTo(g.x - 8, gy);
      ctx.lineTo(g.x - 22, gy - 10);
      ctx.lineTo(g.x - 16, gy + 6);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(g.x + 8, gy);
      ctx.lineTo(g.x + 22, gy - 10);
      ctx.lineTo(g.x + 16, gy + 6);
      ctx.closePath();
      ctx.fill();
    } else {
      // Goblin feet
      ctx.fillStyle = "#386641";
      ctx.fillRect(g.x - 8, g.y - 6, 6, 6);
      ctx.fillRect(g.x + 2, g.y - 6, 6, 6);
    }

    // Green goblin head/body
    ctx.fillStyle = "#52b788";
    ctx.beginPath();
    ctx.arc(g.x, gy, g.radius, 0, Math.PI * 2);
    ctx.fill();

    // Pointed goblin ears
    ctx.fillStyle = "#40916c";
    ctx.beginPath();
    ctx.moveTo(g.x - 10, gy - 3);
    ctx.lineTo(g.x - 18, gy - 8);
    ctx.lineTo(g.x - 10, gy + 2);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(g.x + 10, gy - 3);
    ctx.lineTo(g.x + 18, gy - 8);
    ctx.lineTo(g.x + 10, gy + 2);
    ctx.closePath();
    ctx.fill();

    // Glowing yellow goblin eyes
    ctx.fillStyle = "#ffbe0b";
    ctx.beginPath();
    ctx.arc(g.x - 4, gy - 2, 2.2, 0, Math.PI * 2);
    ctx.arc(g.x + 4, gy - 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Level 5 Goblin Fortress visuals
function drawFortressTorch(x, y) {
  ctx.fillStyle = "#3d2614";
  ctx.fillRect(x - 3, y, 6, 22);

  const glow = ctx.createRadialGradient(x, y - 4, 2, x, y - 4, 34);
  glow.addColorStop(0, "rgba(255, 190, 11, 0.9)");
  glow.addColorStop(0.5, "rgba(255, 84, 0, 0.4)");
  glow.addColorStop(1, "rgba(255, 84, 0, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - 4, 34, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ff5400";
  ctx.beginPath();
  ctx.arc(x, y - 4, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffbe0b";
  ctx.beginPath();
  ctx.arc(x, y - 6, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawGoblinFortressBackground() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#0f0714");
  skyGrad.addColorStop(0.55, "#261024");
  skyGrad.addColorStop(1, "#4a1525");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Distant fortress towers and battlements
  ctx.fillStyle = "#180c1c";
  const towers = [
    { x: 40, y: 120, w: 90, h: 315 },
    { x: 250, y: 145, w: 100, h: 290 },
    { x: 510, y: 110, w: 110, h: 325 },
    { x: 755, y: 135, w: 105, h: 300 }
  ];
  for (const t of towers) {
    ctx.fillRect(t.x, t.y, t.w, t.h);
    // Battlement merlons
    for (let mx = t.x; mx < t.x + t.w; mx += 22) {
      ctx.fillRect(mx, t.y - 14, 14, 14);
    }
    // Glowing fortress window
    ctx.fillStyle = "#ff5400";
    ctx.fillRect(t.x + t.w / 2 - 6, t.y + 32, 12, 22);
    ctx.fillStyle = "#180c1c";
  }

  // Connecting castle wall
  ctx.fillStyle = "#211126";
  ctx.fillRect(0, 220, canvas.width, 215);

  // Wall torches
  drawFortressTorch(155, 245);
  drawFortressTorch(395, 245);
  drawFortressTorch(660, 245);
  drawFortressTorch(835, 245);

  // Glowing molten lava at the bottom
  const lavaGlow = ctx.createLinearGradient(0, 410, 0, 435);
  lavaGlow.addColorStop(0, "rgba(255, 84, 0, 0)");
  lavaGlow.addColorStop(1, "rgba(255, 84, 0, 0.45)");
  ctx.fillStyle = lavaGlow;
  ctx.fillRect(0, 410, canvas.width, 25);

  const lavaGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  lavaGrad.addColorStop(0, "#ffbe0b");
  lavaGrad.addColorStop(0.25, "#ff5400");
  lavaGrad.addColorStop(1, "#9d0208");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, 435, canvas.width, 65);
}

function drawFortressPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  ctx.fillRect(x + 4, y + 6, width, height);

  const wallGrad = ctx.createLinearGradient(x, y, x, y + height);
  wallGrad.addColorStop(0, "#43384a");
  wallGrad.addColorStop(1, "#221a29");
  ctx.fillStyle = wallGrad;
  ctx.fillRect(x, y, width, height);

  // Stone seams
  ctx.strokeStyle = "rgba(15, 8, 20, 0.55)";
  ctx.lineWidth = 2;
  for (let ry = y + 26; ry < y + height; ry += 26) {
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + width, ry);
    ctx.stroke();
  }

  // Iron & crimson top trim
  ctx.fillStyle = "#6a040f";
  ctx.fillRect(x, y, width, 7);
  ctx.fillStyle = "#e85d04";
  ctx.fillRect(x, y, width, 2);
}

function drawFortressHazards() {
  // Iron floor spike traps
  for (const t of fortressTraps) {
    ctx.fillStyle = "#ced4da";
    for (let sx = -8; sx <= 8; sx += 8) {
      ctx.beginPath();
      ctx.moveTo(t.x + sx - 4, t.y);
      ctx.lineTo(t.x + sx, t.y - t.height);
      ctx.lineTo(t.x + sx + 4, t.y);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Moving fireball sentinels
  for (const obs of fortressObstacles) {
    const glow = ctx.createRadialGradient(obs.x, obs.y, 2, obs.x, obs.y, 26);
    glow.addColorStop(0, "rgba(255, 190, 11, 0.9)");
    glow.addColorStop(0.5, "rgba(255, 84, 0, 0.45)");
    glow.addColorStop(1, "rgba(255, 84, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#dc2f02";
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffba08";
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, obs.radius * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Level 6 Haunted Swamp visuals
function drawTwistedTree(x, groundY, scale) {
  ctx.strokeStyle = "#16261f";
  ctx.lineWidth = 10 * scale;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.quadraticCurveTo(x - 16 * scale, groundY - 60 * scale, x + 8 * scale, groundY - 125 * scale);
  ctx.stroke();

  ctx.lineWidth = 5 * scale;
  ctx.beginPath();
  ctx.moveTo(x - 4 * scale, groundY - 75 * scale);
  ctx.quadraticCurveTo(x - 36 * scale, groundY - 95 * scale, x - 48 * scale, groundY - 115 * scale);
  ctx.moveTo(x + 4 * scale, groundY - 95 * scale);
  ctx.quadraticCurveTo(x + 34 * scale, groundY - 110 * scale, x + 44 * scale, groundY - 135 * scale);
  ctx.stroke();

  // Hanging swamp moss
  ctx.strokeStyle = "rgba(82, 183, 136, 0.45)";
  ctx.lineWidth = 2;
  for (let mx = -36; mx <= 36; mx += 18) {
    ctx.beginPath();
    ctx.moveTo(x + mx * scale, groundY - 108 * scale);
    ctx.lineTo(x + mx * scale, groundY - 82 * scale);
    ctx.stroke();
  }
}

function drawGlowingSwampMushroom(x, groundY, color) {
  const glow = ctx.createRadialGradient(x, groundY - 10, 2, x, groundY - 10, 22);
  glow.addColorStop(0, color);
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, groundY - 10, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#d8f3dc";
  ctx.fillRect(x - 2.5, groundY - 9, 5, 9);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, groundY - 9, 8, Math.PI, 0);
  ctx.fill();
}

function drawHauntedSwampBackground() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#0a1412");
  skyGrad.addColorStop(0.55, "#162b24");
  skyGrad.addColorStop(1, "#1e3a2f");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Twisted background swamp trees
  drawTwistedTree(115, 435, 1.1);
  drawTwistedTree(315, 435, 0.9);
  drawTwistedTree(590, 435, 1.05);
  drawTwistedTree(810, 435, 0.95);

  // Murky swamp water
  const swampGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  swampGrad.addColorStop(0, "#2d6a4f");
  swampGrad.addColorStop(0.5, "#1b4332");
  swampGrad.addColorStop(1, "#081c15");
  ctx.fillStyle = swampGrad;
  ctx.fillRect(0, 435, canvas.width, 65);

  // Green fog layers over the swamp
  ctx.fillStyle = "rgba(116, 198, 157, 0.16)";
  ctx.fillRect(0, 395, canvas.width, 45);
  ctx.fillStyle = "rgba(82, 183, 136, 0.12)";
  ctx.fillRect(0, 365, canvas.width, 40);
}

function drawSwampPlatform(p) {
  drawFloatingPlatform(p.x, p.y, p.width, p.height);
  if (p.sinkable) {
    // Subtle amber indicator stripe to show sinking bog platform
    ctx.fillStyle = "rgba(255, 209, 102, 0.45)";
    ctx.fillRect(p.x + 12, p.y + 8, p.width - 24, 3);
  }
}

function drawSwampDecorations() {
  drawGlowingSwampMushroom(platforms[0].x + 25, platforms[0].y, "#70e000");
  drawGlowingSwampMushroom(platforms[1].x + 30, platforms[1].y, "#4cc9f0");
  drawGlowingSwampMushroom(platforms[2].x + 35, platforms[2].y, "#70e000");

  // Animated swamp fireflies
  const fireflies = [
    { x: 160, y: 240, phase: 0 },
    { x: 280, y: 210, phase: 1.4 },
    { x: 450, y: 230, phase: 2.6 },
    { x: 640, y: 205, phase: 3.8 },
    { x: 790, y: 235, phase: 4.9 }
  ];
  for (const f of fireflies) {
    const fx = f.x + Math.sin(elapsedTime * 1.5 + f.phase) * 14;
    const fy = f.y + Math.cos(elapsedTime * 2.0 + f.phase) * 10;
    ctx.fillStyle = "rgba(181, 255, 107, 0.85)";
    ctx.beginPath();
    ctx.arc(fx, fy, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSwampObstacles() {
  for (const obs of swampObstacles) {
    const glow = ctx.createRadialGradient(obs.x, obs.y, 2, obs.x, obs.y, 24);
    glow.addColorStop(0, "rgba(112, 224, 0, 0.75)");
    glow.addColorStop(1, "rgba(112, 224, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2d6a4f";
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b5ff6b";
    ctx.beginPath();
    ctx.arc(obs.x - 4, obs.y - 2, 2.3, 0, Math.PI * 2);
    ctx.arc(obs.x + 4, obs.y - 2, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Level 7 Frozen Mountains visuals
function drawSnowyPineTree(x, baseY, height) {
  drawPineTree(x, baseY, height, "#1b4332");
  // Snow cap on top tier
  ctx.fillStyle = "#f1faee";
  ctx.beginPath();
  ctx.moveTo(x, baseY - height);
  ctx.lineTo(x - height * 0.14, baseY - height * 0.78);
  ctx.lineTo(x + height * 0.14, baseY - height * 0.78);
  ctx.closePath();
  ctx.fill();
}

function drawFrozenMountainsBackground() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#0b1d33");
  skyGrad.addColorStop(0.55, "#1d3e5e");
  skyGrad.addColorStop(1, "#4a7c9b");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Snow-covered mountains
  ctx.fillStyle = "#355070";
  ctx.beginPath();
  ctx.moveTo(0, 435);
  ctx.lineTo(130, 175);
  ctx.lineTo(290, 355);
  ctx.lineTo(460, 150);
  ctx.lineTo(640, 350);
  ctx.lineTo(790, 185);
  ctx.lineTo(900, 315);
  ctx.lineTo(900, 435);
  ctx.closePath();
  ctx.fill();

  // White snow peaks
  ctx.fillStyle = "#f1faee";
  const peaks = [
    { x: 130, y: 175, w: 38, h: 52 },
    { x: 460, y: 150, w: 46, h: 60 },
    { x: 790, y: 185, w: 36, h: 48 }
  ];
  for (const pk of peaks) {
    ctx.beginPath();
    ctx.moveTo(pk.x, pk.y);
    ctx.lineTo(pk.x - pk.w, pk.y + pk.h);
    ctx.lineTo(pk.x + pk.w, pk.y + pk.h);
    ctx.closePath();
    ctx.fill();
  }

  // Icy cave entrance silhouette
  ctx.fillStyle = "#0d1b2a";
  ctx.beginPath();
  ctx.arc(140, 435, 36, Math.PI, 0);
  ctx.fill();

  // Frozen waterfalls
  const falls = [
    { x: 255, w: 28 },
    { x: 635, w: 34 }
  ];
  for (const f of falls) {
    const iceGrad = ctx.createLinearGradient(f.x, 230, f.x, 435);
    iceGrad.addColorStop(0, "#caf0f8");
    iceGrad.addColorStop(1, "#48cae4");
    ctx.fillStyle = iceGrad;
    ctx.fillRect(f.x, 230, f.w, 205);
  }

  // Snowy pine trees
  drawSnowyPineTree(50, 435, 115);
  drawSnowyPineTree(335, 435, 105);
  drawSnowyPineTree(555, 435, 120);
  drawSnowyPineTree(855, 435, 110);

  // Icy river at bottom
  const riverGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  riverGrad.addColorStop(0, "#90e0ef");
  riverGrad.addColorStop(1, "#0077b6");
  ctx.fillStyle = riverGrad;
  ctx.fillRect(0, 435, canvas.width, 65);
}

function drawIcyPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(x + 4, y + 6, width, height);

  const iceGrad = ctx.createLinearGradient(x, y, x, y + height);
  iceGrad.addColorStop(0, "#90e0ef");
  iceGrad.addColorStop(1, "#0096c7");
  ctx.fillStyle = iceGrad;
  ctx.fillRect(x, y, width, height);

  // Frosty snow top
  ctx.fillStyle = "#f1faee";
  ctx.fillRect(x - 2, y, width + 4, 7);

  // Hanging icicles
  ctx.fillStyle = "#caf0f8";
  for (let ix = x + 12; ix < x + width - 10; ix += 26) {
    ctx.beginPath();
    ctx.moveTo(ix - 4, y + height);
    ctx.lineTo(ix, y + height + 12);
    ctx.lineTo(ix + 4, y + height);
    ctx.closePath();
    ctx.fill();
  }
}

function drawIceCastlePortal(x, groundY) {
  const centerY = groundY - 36;
  const aura = ctx.createRadialGradient(x, centerY, 8, x, centerY, 54);
  aura.addColorStop(0, "rgba(202, 240, 248, 0.95)");
  aura.addColorStop(0.5, "rgba(72, 202, 228, 0.45)");
  aura.addColorStop(1, "rgba(72, 202, 228, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x, centerY, 54, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#caf0f8";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(x, centerY, 22, 32, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#48cae4";
  ctx.beginPath();
  ctx.ellipse(x, centerY, 17, 27, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawFrozenObstacles() {
  // Moving ice obstacles
  for (const obs of iceObstacles) {
    ctx.fillStyle = "#caf0f8";
    ctx.beginPath();
    ctx.moveTo(obs.x, obs.y - obs.radius - 4);
    ctx.lineTo(obs.x + obs.radius, obs.y);
    ctx.lineTo(obs.x, obs.y + obs.radius + 4);
    ctx.lineTo(obs.x - obs.radius, obs.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#00b4d8";
    ctx.beginPath();
    ctx.arc(obs.x, obs.y, obs.radius * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  // Falling snow obstacles
  for (const sb of fallingSnowballs) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(sb.x, sb.y, sb.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#90e0ef";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

// Level 8 Sky Kingdom visuals
function drawSkyIsland(x, y, w, h, hasCastle) {
  // Island rocky underside
  ctx.fillStyle = "#6c757d";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w * 0.65, y + h);
  ctx.lineTo(x + w * 0.3, y + h * 0.85);
  ctx.closePath();
  ctx.fill();

  // Grassy top
  ctx.fillStyle = "#52b788";
  ctx.fillRect(x - 3, y - 5, w + 6, 8);

  // Small waterfall off island edge
  ctx.fillStyle = "rgba(144, 224, 239, 0.7)";
  ctx.fillRect(x + w * 0.72, y + 2, 10, h * 1.4);

  if (hasCastle) {
    ctx.fillStyle = "#e9ecef";
    ctx.fillRect(x + w * 0.25, y - 34, w * 0.45, 29);
    ctx.fillStyle = "#f4c430";
    ctx.beginPath();
    ctx.moveTo(x + w * 0.25, y - 34);
    ctx.lineTo(x + w * 0.47, y - 56);
    ctx.lineTo(x + w * 0.7, y - 34);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSkyKingdomBackground() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#1d4e89");
  skyGrad.addColorStop(0.55, "#4ea8de");
  skyGrad.addColorStop(1, "#caf0f8");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Distant floating islands & sky castles
  drawSkyIsland(110, 145, 95, 42, true);
  drawSkyIsland(430, 115, 110, 48, false);
  drawSkyIsland(710, 150, 105, 45, true);

  // Fluffy cloud sea at the bottom
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  for (let cx = 20; cx <= 900; cx += 65) {
    ctx.beginPath();
    ctx.arc(cx, 462, 42, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(0, 455, canvas.width, 45);
}

function drawSkyPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(x + 4, y + 6, width, height);

  // White-gold marble platform
  ctx.fillStyle = "#e9ecef";
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = "#f4c430";
  ctx.fillRect(x - 2, y, width + 4, 6);
}

function drawSkyWindZones() {
  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 2;
  for (const wz of skyWindZones) {
    const dir = wz.forceX > 0 ? 1 : -1;
    for (let i = 0; i < 3; i++) {
      const offset = ((elapsedTime * 70 + i * 55) % (wz.xEnd - wz.xStart));
      const sx = dir > 0 ? wz.xStart + offset : wz.xEnd - offset;
      const sy = 215 + i * 42;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + dir * 24, sy);
      ctx.stroke();
    }
  }
}

function drawSkyPalacePortal(x, groundY) {
  const centerY = groundY - 36;
  const aura = ctx.createRadialGradient(x, centerY, 8, x, centerY, 54);
  aura.addColorStop(0, "rgba(255, 250, 205, 0.95)");
  aura.addColorStop(0.5, "rgba(244, 196, 48, 0.5)");
  aura.addColorStop(1, "rgba(244, 196, 48, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x, centerY, 54, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(x, centerY, 22, 32, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.ellipse(x, centerY, 17, 27, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Level 9 Ancient Temple visuals
function drawTemplePillar(x, topY, bottomY) {
  ctx.fillStyle = "#3c493f";
  ctx.fillRect(x, topY, 28, bottomY - topY);
  ctx.fillStyle = "#d4a373";
  ctx.fillRect(x - 4, topY, 36, 10);
  ctx.fillRect(x - 4, bottomY - 10, 36, 10);

  // Glowing carved rune
  ctx.fillStyle = "#72efdd";
  ctx.fillRect(x + 11, topY + 40, 6, 18);
  ctx.fillRect(x + 7, topY + 46, 14, 5);
}

function drawAncientTempleBackground() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#132a1e");
  skyGrad.addColorStop(0.6, "#274737");
  skyGrad.addColorStop(1, "#3a604a");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Distant stone pillars & ancient statues
  drawTemplePillar(95, 110, 435);
  drawTemplePillar(290, 140, 435);
  drawTemplePillar(560, 120, 435);
  drawTemplePillar(780, 105, 435);

  // Ancient golden temple arch silhouette
  ctx.fillStyle = "#4a5759";
  ctx.fillRect(405, 195, 65, 90);
  ctx.fillStyle = "#f4c430";
  ctx.fillRect(422, 212, 30, 8);

  // Jungle hanging vines
  ctx.strokeStyle = "#2d6a4f";
  ctx.lineWidth = 3;
  for (let vx = 45; vx < 880; vx += 110) {
    ctx.beginPath();
    ctx.moveTo(vx, 0);
    ctx.quadraticCurveTo(vx + 12, 55, vx - 6, 110);
    ctx.stroke();
  }

  // Deep temple chasm water
  const poolGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  poolGrad.addColorStop(0, "#1b4332");
  poolGrad.addColorStop(1, "#081c15");
  ctx.fillStyle = poolGrad;
  ctx.fillRect(0, 435, canvas.width, 65);
}

function drawTemplePlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(x + 4, y + 6, width, height);

  ctx.fillStyle = "#5c6760";
  ctx.fillRect(x, y, width, height);

  // Golden temple trim & glowing rune strip
  ctx.fillStyle = "#d4a373";
  ctx.fillRect(x, y, width, 6);
  ctx.fillStyle = "#72efdd";
  ctx.fillRect(x + 12, y + 12, width - 24, 3);
}

function drawTempleMechanics() {
  // Timed floor traps with clear warning indicator
  for (const trap of templeTraps) {
    const state = getTempleTrapState(trap);
    if (state === "safe") {
      ctx.fillStyle = "#495057";
      ctx.fillRect(trap.x - trap.halfWidth, trap.y - 3, trap.halfWidth * 2, 3);
    } else if (state === "warning") {
      ctx.fillStyle = "#ffbe0b";
      ctx.fillRect(trap.x - trap.halfWidth, trap.y - 5, trap.halfWidth * 2, 5);
      ctx.fillStyle = "#ff006e";
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("!", trap.x, trap.y - 10);
    } else {
      ctx.fillStyle = "#e63946";
      for (let sx = -8; sx <= 8; sx += 8) {
        ctx.beginPath();
        ctx.moveTo(trap.x + sx - 4, trap.y);
        ctx.lineTo(trap.x + sx, trap.y - trap.height);
        ctx.lineTo(trap.x + sx + 4, trap.y);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // Rune switch on Platform 3
  ctx.fillStyle = templeSwitch.activated ? "#70e000" : "#4cc9f0";
  ctx.fillRect(templeSwitch.x - 10, templeSwitch.y - 8, 20, 8);
  ctx.fillStyle = "#f4c430";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(templeSwitch.activated ? "Gate Open!" : "Touch Rune Switch", templeSwitch.x, templeSwitch.y - 16);

  // Magical puzzle gate on Platform 4
  if (!templeGate.isOpen) {
    ctx.fillStyle = "rgba(76, 201, 240, 0.78)";
    ctx.fillRect(templeGate.x, templeGate.y, templeGate.width, templeGate.height);
    ctx.strokeStyle = "#f4c430";
    ctx.lineWidth = 2;
    ctx.strokeRect(templeGate.x, templeGate.y, templeGate.width, templeGate.height);
  }
}

// Level 10 Shadow Kingdom visuals
function drawShadowKingdomBackground() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, "#0b0214");
  skyGrad.addColorStop(0.55, "#240046");
  skyGrad.addColorStop(1, "#3c096c");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Connected dark castle walls & battlements behind the towers
  ctx.fillStyle = "#19062b";
  ctx.fillRect(0, 245, canvas.width, 190);
  for (let mx = 0; mx < canvas.width; mx += 28) {
    ctx.fillRect(mx, 231, 16, 14);
  }

  // Dark castles & magical towers
  ctx.fillStyle = "#140424";
  const towers = [
    { x: 60, y: 125, w: 70, h: 310 },
    { x: 260, y: 95, w: 90, h: 340 },
    { x: 515, y: 115, w: 80, h: 320 },
    { x: 750, y: 85, w: 105, h: 350 }
  ];
  for (const t of towers) {
    ctx.fillRect(t.x, t.y, t.w, t.h);
    // Pointed spire
    ctx.beginPath();
    ctx.moveTo(t.x - 6, t.y);
    ctx.lineTo(t.x + t.w / 2, t.y - 36);
    ctx.lineTo(t.x + t.w + 6, t.y);
    ctx.closePath();
    ctx.fill();

    // Glowing tower rune window
    ctx.fillStyle = "#c77dff";
    ctx.fillRect(t.x + t.w / 2 - 5, t.y + 34, 10, 22);
    ctx.fillStyle = "#140424";
  }

  // Glowing orange light around the lava river
  const lavaAura = ctx.createLinearGradient(0, 395, 0, 435);
  lavaAura.addColorStop(0, "rgba(255, 84, 0, 0)");
  lavaAura.addColorStop(1, "rgba(255, 110, 0, 0.5)");
  ctx.fillStyle = lavaAura;
  ctx.fillRect(0, 395, canvas.width, 40);

  // Glowing lava river at the bottom
  const lavaGrad = ctx.createLinearGradient(0, 435, 0, canvas.height);
  lavaGrad.addColorStop(0, "#ffba08");
  lavaGrad.addColorStop(0.3, "#ff5400");
  lavaGrad.addColorStop(1, "#6a040f");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, 435, canvas.width, 65);

  // Animated rising lava embers
  for (let i = 0; i < 10; i++) {
    const progress = (elapsedTime * 0.45 + i * 0.13) % 1;
    const ex = 45 + i * 92 + Math.sin(elapsedTime * 2 + i) * 10;
    const ey = 435 - progress * 85;
    ctx.fillStyle = `rgba(255, 190, 11, ${(1 - progress) * 0.85})`;
    ctx.beginPath();
    ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Floating purple and golden magical particles
  for (let i = 0; i < 8; i++) {
    const px = 70 + i * 110 + Math.cos(elapsedTime * 1.2 + i) * 14;
    const py = 120 + (i % 3) * 45 + Math.sin(elapsedTime * 1.6 + i) * 12;
    ctx.fillStyle = i % 2 === 0 ? "rgba(199, 125, 255, 0.8)" : "rgba(255, 215, 0, 0.8)";
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawShadowPlatform(x, y, width, height) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(x + 4, y + 6, width, height);

  ctx.fillStyle = "#2b193d";
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = "#9d4edd";
  ctx.fillRect(x, y, width, 6);
  ctx.fillStyle = "#ffba08";
  ctx.fillRect(x, y, width, 2);
}

function drawShadowHazards() {
  // Timed floor traps with clear warning indicator
  for (const trap of shadowTraps) {
    const state = getTempleTrapState(trap);
    if (state === "safe") {
      ctx.fillStyle = "#3c096c";
      ctx.fillRect(trap.x - trap.halfWidth, trap.y - 3, trap.halfWidth * 2, 3);
    } else if (state === "warning") {
      ctx.fillStyle = "#ffbe0b";
      ctx.fillRect(trap.x - trap.halfWidth, trap.y - 5, trap.halfWidth * 2, 5);
      ctx.fillStyle = "#ff006e";
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("!", trap.x, trap.y - 10);
    } else {
      ctx.fillStyle = "#ff006e";
      for (let sx = -8; sx <= 8; sx += 8) {
        ctx.beginPath();
        ctx.moveTo(trap.x + sx - 4, trap.y);
        ctx.lineTo(trap.x + sx, trap.y - trap.height);
        ctx.lineTo(trap.x + sx + 4, trap.y);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // Final Shadow Guardian boss
  const gx = shadowGuardian.x;
  const gy = shadowGuardian.y;
  const pulseRadius = 36 + Math.sin(elapsedTime * 4) * 5;

  const gGlow = ctx.createRadialGradient(gx, gy, 4, gx, gy, pulseRadius);
  gGlow.addColorStop(0, "rgba(199, 125, 255, 0.9)");
  gGlow.addColorStop(0.55, "rgba(123, 44, 191, 0.45)");
  gGlow.addColorStop(1, "rgba(123, 44, 191, 0)");
  ctx.fillStyle = gGlow;
  ctx.beginPath();
  ctx.arc(gx, gy, pulseRadius, 0, Math.PI * 2);
  ctx.fill();

  // Large jagged shadow wings
  const wingFlap = Math.sin(elapsedTime * 6) * 5;
  ctx.fillStyle = "#1d0636";
  ctx.strokeStyle = "#9d4edd";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(gx - 10, gy - 2);
  ctx.lineTo(gx - 38, gy - 18 + wingFlap);
  ctx.lineTo(gx - 28, gy + 4 + wingFlap);
  ctx.lineTo(gx - 34, gy + 14);
  ctx.lineTo(gx - 10, gy + 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(gx + 10, gy - 2);
  ctx.lineTo(gx + 38, gy - 18 + wingFlap);
  ctx.lineTo(gx + 28, gy + 4 + wingFlap);
  ctx.lineTo(gx + 34, gy + 14);
  ctx.lineTo(gx + 10, gy + 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dark horned creature silhouette
  ctx.fillStyle = "#10002b";
  ctx.beginPath();
  ctx.arc(gx, gy, shadowGuardian.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c77dff";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Curved horns
  ctx.fillStyle = "#5a189a";
  ctx.beginPath();
  ctx.moveTo(gx - 10, gy - 10);
  ctx.lineTo(gx - 18, gy - 25);
  ctx.lineTo(gx - 4, gy - 14);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(gx + 10, gy - 10);
  ctx.lineTo(gx + 18, gy - 25);
  ctx.lineTo(gx + 4, gy - 14);
  ctx.closePath();
  ctx.fill();

  // Glowing crimson guardian eyes
  ctx.fillStyle = "#ff006e";
  ctx.beginPath();
  ctx.arc(gx - 5, gy - 2, 3, 0, Math.PI * 2);
  ctx.arc(gx + 5, gy - 2, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawUltimateGoldenPortal(x, groundY) {
  const centerY = groundY - 38;
  const aura = ctx.createRadialGradient(x, centerY, 10, x, centerY, 64);
  aura.addColorStop(0, "rgba(255, 255, 220, 1)");
  aura.addColorStop(0.45, "rgba(255, 215, 0, 0.65)");
  aura.addColorStop(1, "rgba(255, 215, 0, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x, centerY, 64, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ffd700";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(x, centerY, 24, 34, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#fff3b0";
  ctx.beginPath();
  ctx.ellipse(x, centerY, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawLevel2MysticCave() {
  drawCaveBackground();

  // Extra glowing crystals & atmospheric cave lighting
  drawCrystalCluster(45, 330, 0.75, "#4cc9f0", "rgba(76, 201, 240, 0.45)", false);
  drawCrystalCluster(475, 330, 0.8, "#9d4edd", "rgba(157, 78, 221, 0.45)", false);
  drawCrystalCluster(735, 290, 0.85, "#4cc9f0", "rgba(76, 201, 240, 0.45)", false);

  platforms.forEach((p) => drawRockyPlatform(p.x, p.y, p.width, p.height));
  drawRockyPlatform(caveMovingPlatform.x, caveMovingPlatform.y, caveMovingPlatform.width, caveMovingPlatform.height);

  // Cave rocks & glowing mushrooms on platforms
  drawRock(125, 330, 1.0);
  drawGlowingSwampMushroom(405, 330, "#4cc9f0");
  drawRock(665, 290, 1.1);
  drawGlowingSwampMushroom(700, 290, "#9d4edd");

  drawPlacedBridges();
  drawBridgePreview();
  drawObstacles();

  // Welcome, objective, and guidance banner
  ctx.save();
  ctx.fillStyle = "rgba(11, 7, 24, 0.78)";
  ctx.strokeStyle = "#9d4edd";
  ctx.lineWidth = 2;
  ctx.fillRect(210, 14, 480, 50);
  ctx.strokeRect(210, 14, 480, 50);

  ctx.textAlign = "center";
  ctx.fillStyle = "#4cc9f0";
  ctx.font = "bold 16px Georgia, serif";
  ctx.fillText("Welcome to Mystic Cave!", 450, 35);

  ctx.fillStyle = "#e6efe6";
  ctx.font = "13px Segoe UI, sans-serif";
  ctx.fillText("Objective: Cross the mysterious cave and reach the magical portal!", 450, 54);

  if (placedBridges.length === 0) {
    const bob = Math.sin(performance.now() * 0.004) * 4;
    ctx.fillStyle = "#72efdd";
    ctx.font = "bold 13px Segoe UI, sans-serif";
    ctx.fillText("Hold E to build cave bridge  →", 272, 275 + bob);
  }
  ctx.restore();

  drawPortal(PORTAL.x, PORTAL.y);
  drawPlayer(player.x, player.y);
  drawMagicalParticles();
}

// Draw the complete scene for the active level
function drawScene() {
  if (currentLevel === 2) {
    drawLevel2MysticCave();
    return;
  }

  if (currentLevel === 10) {
    drawShadowKingdomBackground();
    platforms.forEach((p) => drawShadowPlatform(p.x, p.y, p.width, p.height));
    drawShadowPlatform(shadowMovingPlatform.x, shadowMovingPlatform.y, shadowMovingPlatform.width, shadowMovingPlatform.height);
    drawPlacedBridges();
    drawBridgePreview();
    drawShadowHazards();
    drawUltimateGoldenPortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 9) {
    drawAncientTempleBackground();
    platforms.forEach((p) => drawTemplePlatform(p.x, p.y, p.width, p.height));
    drawTemplePlatform(templeMovingPlatform.x, templeMovingPlatform.y, templeMovingPlatform.width, templeMovingPlatform.height);
    drawPlacedBridges();
    drawBridgePreview();
    drawTempleMechanics();
    drawPortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 8) {
    drawSkyKingdomBackground();
    drawSkyWindZones();
    platforms.forEach((p) => drawSkyPlatform(p.x, p.y, p.width, p.height));
    drawSkyPlatform(skyMovingPlatform.x, skyMovingPlatform.y, skyMovingPlatform.width, skyMovingPlatform.height);
    drawPlacedBridges();
    drawBridgePreview();
    drawSkyPalacePortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 7) {
    drawFrozenMountainsBackground();
    platforms.forEach((p) => drawIcyPlatform(p.x, p.y, p.width, p.height));
    drawPlacedBridges();
    drawBridgePreview();
    drawFrozenObstacles();
    drawIceCastlePortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 6) {
    drawHauntedSwampBackground();
    platforms.forEach((p) => drawSwampPlatform(p));
    drawSwampDecorations();
    drawPlacedBridges();
    drawBridgePreview();
    drawSwampObstacles();
    drawPortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 5) {
    drawGoblinFortressBackground();
    platforms.forEach((p) => drawFortressPlatform(p.x, p.y, p.width, p.height));
    drawPlacedBridges();
    drawBridgePreview();
    drawFortressHazards();
    drawPortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 4) {
    drawGoblinVillageBackground();
    platforms.forEach((p) => drawPlatform(p.x, p.y, p.width, p.height));
    drawVillageDecorations();
    drawPlacedBridges();
    drawBridgePreview();
    drawGoblinVillageHazards();
    drawPortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  if (currentLevel === 3) {
    drawCrystalValleyBackground();
    platforms.forEach((p) => drawCrystalValleyPlatform(p.x, p.y, p.width, p.height));
    drawPlacedBridges();
    drawBridgePreview();
    drawCrystalObstacles();
    drawPortal(PORTAL.x, PORTAL.y);
    drawPlayer(player.x, player.y);
    drawMagicalParticles();
    return;
  }

  drawSkyAndClouds();
  drawMountains();
  if (currentLevel === 2) {
    drawWaterfalls();
  }
  drawForestLayer();
  drawRiver();

  if (currentLevel === 1 || currentLevel >= 10) {
    platforms.forEach((p) => drawPlatform(p.x, p.y, p.width, p.height));
    drawPlacedBridges();
    drawBridgePreview();
    drawDecorations();
    if (currentLevel === 1) {
      drawLevel1Guidance();
    }
  } else {
    drawRiverRocks();
    platforms.forEach((p) => drawFloatingPlatform(p.x, p.y, p.width, p.height));
    drawPlacedBridges();
    drawBridgePreview();
    drawObstacles();
  }

  drawPortal(PORTAL.x, PORTAL.y);
  drawPlayer(player.x, player.y);
  drawMagicalParticles();
}

function gameLoop(timestamp) {
  if (!isGameRunning || isPaused) return;

  if (lastTimestamp === 0) {
    lastTimestamp = timestamp;
  }
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
  lastTimestamp = timestamp;

  if (currentLevel >= 2 && !isLevelCompleted && !isGameOver) {
    elapsedTime += dt;
    if (currentLevel === 2) {
      for (const obs of obstacles) {
        obs.y = obs.baseY + Math.sin(elapsedTime * obs.speed + obs.phase) * obs.range;
      }
      caveMovingPlatform.prevY = caveMovingPlatform.y;
      caveMovingPlatform.y =
        caveMovingPlatform.baseY + Math.sin(elapsedTime * caveMovingPlatform.speed) * caveMovingPlatform.range;
      const onCaveMover =
        player.isOnGround &&
        player.x + player.width / 2 > caveMovingPlatform.x &&
        player.x - player.width / 2 < caveMovingPlatform.x + caveMovingPlatform.width &&
        Math.abs(player.y - caveMovingPlatform.prevY) <= 6;
      if (onCaveMover) {
        player.y += caveMovingPlatform.y - caveMovingPlatform.prevY;
      }
    } else if (currentLevel === 3) {
      for (const obs of crystalObstacles) {
        obs.y = obs.baseY + Math.sin(elapsedTime * obs.speed + obs.phase) * obs.range;
      }
    } else if (currentLevel === 4) {
      const groundGoblin = goblinPatrols[0];
      groundGoblin.x += groundGoblin.vx * dt;
      if (groundGoblin.x <= groundGoblin.minX) {
        groundGoblin.x = groundGoblin.minX;
        groundGoblin.vx = Math.abs(groundGoblin.vx);
      } else if (groundGoblin.x >= groundGoblin.maxX) {
        groundGoblin.x = groundGoblin.maxX;
        groundGoblin.vx = -Math.abs(groundGoblin.vx);
      }

      const airGoblin = goblinPatrols[1];
      airGoblin.y = airGoblin.baseY + Math.sin(elapsedTime * airGoblin.speed + airGoblin.phase) * airGoblin.range;
    } else if (currentLevel === 5) {
      for (const obs of fortressObstacles) {
        obs.y = obs.baseY + Math.sin(elapsedTime * obs.speed + obs.phase) * obs.range;
      }
    } else if (currentLevel === 6) {
      for (const obs of swampObstacles) {
        obs.y = obs.baseY + Math.sin(elapsedTime * obs.speed + obs.phase) * obs.range;
      }

      // Sinking platform gradually sinks when stood on, and floats back up when left
      const sinkPlatform = platforms[1];
      const standingOnSink =
        player.isOnGround &&
        activePlatformIndex === 1 &&
        Math.abs(player.y - sinkPlatform.y) <= 4;

      if (standingOnSink && sinkPlatform.y < sinkPlatform.maxSinkY) {
        const delta = Math.min(26 * dt, sinkPlatform.maxSinkY - sinkPlatform.y);
        sinkPlatform.y += delta;
        player.y += delta;
      } else if (!standingOnSink && sinkPlatform.y > sinkPlatform.baseY) {
        sinkPlatform.y = Math.max(sinkPlatform.baseY, sinkPlatform.y - 20 * dt);
      }
    } else if (currentLevel === 7) {
      for (const obs of iceObstacles) {
        obs.y = obs.baseY + Math.sin(elapsedTime * obs.speed + obs.phase) * obs.range;
      }
      for (const sb of fallingSnowballs) {
        sb.y += sb.speed * dt;
        if (sb.y - sb.radius > canvas.height) {
          sb.y = -20;
        }
      }
    } else if (currentLevel === 8) {
      skyMovingPlatform.prevY = skyMovingPlatform.y;
      skyMovingPlatform.y =
        skyMovingPlatform.baseY + Math.sin(elapsedTime * skyMovingPlatform.speed) * skyMovingPlatform.range;
      const onSkyMover =
        player.isOnGround &&
        player.x + player.width / 2 > skyMovingPlatform.x &&
        player.x - player.width / 2 < skyMovingPlatform.x + skyMovingPlatform.width &&
        Math.abs(player.y - skyMovingPlatform.prevY) <= 6;
      if (onSkyMover) {
        player.y += skyMovingPlatform.y - skyMovingPlatform.prevY;
      }
    } else if (currentLevel === 9) {
      templeMovingPlatform.prevY = templeMovingPlatform.y;
      templeMovingPlatform.y =
        templeMovingPlatform.baseY + Math.sin(elapsedTime * templeMovingPlatform.speed) * templeMovingPlatform.range;
      const onTempleMover =
        player.isOnGround &&
        player.x + player.width / 2 > templeMovingPlatform.x &&
        player.x - player.width / 2 < templeMovingPlatform.x + templeMovingPlatform.width &&
        Math.abs(player.y - templeMovingPlatform.prevY) <= 6;
      if (onTempleMover) {
        player.y += templeMovingPlatform.y - templeMovingPlatform.prevY;
      }
    } else if (currentLevel === 10) {
      shadowMovingPlatform.prevY = shadowMovingPlatform.y;
      shadowMovingPlatform.y =
        shadowMovingPlatform.baseY + Math.sin(elapsedTime * shadowMovingPlatform.speed) * shadowMovingPlatform.range;
      const onShadowMover =
        player.isOnGround &&
        player.x + player.width / 2 > shadowMovingPlatform.x &&
        player.x - player.width / 2 < shadowMovingPlatform.x + shadowMovingPlatform.width &&
        Math.abs(player.y - shadowMovingPlatform.prevY) <= 6;
      if (onShadowMover) {
        player.y += shadowMovingPlatform.y - shadowMovingPlatform.prevY;
      }

      shadowGuardian.x = shadowGuardian.baseX + Math.sin(elapsedTime * shadowGuardian.speed) * shadowGuardian.rangeX;
      shadowGuardian.y =
        shadowGuardian.baseY + Math.cos(elapsedTime * shadowGuardian.speed * 1.3) * shadowGuardian.rangeY;
    }

    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeLeft = 0;
      updateHud();
      triggerGameOver("Time's up! Don't give up. Try again!");
    } else {
      updateHud();
    }
  }

  updatePlayer(dt);
  drawScene();
  animationFrameId = requestAnimationFrame(gameLoop);
}

// Keyboard controls: ArrowLeft/A, ArrowRight/D, Spacebar to jump, E to preview bridge, Esc to pause
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !e.repeat) {
    if (!isGameRunning || isLevelCompleted || isGameOver) return;
    if (isPaused) {
      resumeGame();
    } else {
      pauseGame();
    }
    return;
  }

  if (!isGameRunning || isPaused || isLevelCompleted || isGameOver) return;

  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
    keys.left = true;
  } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
    keys.right = true;
  } else if (e.code === "KeyE" || e.key === "e" || e.key === "E") {
    isPreparingBridge = true;
  } else if ((e.code === "Space" || e.key === " ") && !e.repeat) {
    e.preventDefault();
    if (player.isOnGround) {
      player.vy = player.jumpForce;
      player.isOnGround = false;
      hasPlayedFallSound = false;
      playJumpSound();
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (!isGameRunning || isPaused || isLevelCompleted || isGameOver) return;

  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
    keys.left = false;
  } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
    keys.right = false;
  } else if (e.code === "KeyE" || e.key === "e" || e.key === "E") {
    placeBridge();
  }
});

window.addEventListener("blur", () => {
  keys.left = false;
  keys.right = false;
  isPreparingBridge = false;
  bridgePreviewLength = 0;
});

// Menu and screen elements
const mainMenu = document.getElementById("mainMenu");
const levelSelectScreen = document.getElementById("levelSelectScreen");
const levelGrid = document.getElementById("levelGrid");
const levelSelectBackButton = document.getElementById("levelSelectBackButton");
const gameScreen = document.getElementById("gameScreen");
const levelTitle = document.getElementById("levelTitle");
const hudScore = document.getElementById("hudScore");
const hudTimer = document.getElementById("hudTimer");
const hudLives = document.getElementById("hudLives");
const playButton = document.getElementById("playButton");
const levelButton = document.getElementById("levelButton");
const instructionsButton = document.getElementById("instructionsButton");
const soundButton = document.getElementById("soundButton");
const settingsButton = document.getElementById("settingsButton");
const settingsScreen = document.getElementById("settingsScreen");
const masterSoundToggle = document.getElementById("masterSoundToggle");
const bgMusicToggle = document.getElementById("bgMusicToggle");
const musicVolumeSlider = document.getElementById("musicVolumeSlider");
const musicVolumeValue = document.getElementById("musicVolumeValue");
const sfxVolumeSlider = document.getElementById("sfxVolumeSlider");
const sfxVolumeValue = document.getElementById("sfxVolumeValue");
const fullscreenToggle = document.getElementById("fullscreenToggle");
const resetProgressButton = document.getElementById("resetProgressButton");
const settingsBackButton = document.getElementById("settingsBackButton");
const backButton = document.getElementById("backButton");
const levelCompleteModal = document.getElementById("levelCompleteModal");
const celebrationCanvas = document.getElementById("celebrationCanvas");
const celebrationCtx = celebrationCanvas.getContext("2d");
const completionTitle = document.getElementById("completionTitle");
const starRatingDisplay = document.getElementById("starRatingDisplay");
const completionMessageText = document.querySelector(".completion-text");
const levelScoreText = document.getElementById("levelScoreText");
const finalScoreText = document.getElementById("finalScoreText");
const remainingTimeText = document.getElementById("remainingTimeText");
const nextLevelButton = document.getElementById("nextLevelButton");
const replayLevelButton = document.getElementById("replayLevelButton");
const victoryLevelSelectButton = document.getElementById("victoryLevelSelectButton");
const completionBackButton = document.getElementById("completionBackButton");
const gameOverModal = document.getElementById("gameOverModal");
const gameOverMessage = document.getElementById("gameOverMessage");
const restartLevelButton = document.getElementById("restartLevelButton");
const gameOverLevelSelectButton = document.getElementById("gameOverLevelSelectButton");
const pauseButton = document.getElementById("pauseButton");
const pauseModal = document.getElementById("pauseModal");
const resumeButton = document.getElementById("resumeButton");
const pauseRestartButton = document.getElementById("pauseRestartButton");
const pauseBackButton = document.getElementById("pauseBackButton");

let isSoundOn = gameSettings.masterSound;

// Phase 17: Web Audio API Sound Effects & Fantasy Background Music
let audioCtx = null;
let masterGain = null;
let bgMusicInterval = null;
let bgNoteIndex = 0;
let hasPlayedFallSound = false;
let footstepTimer = 0;
let lastDefeatSoundTime = 0;

const BG_MELODY_FREQS = [220, 261.63, 329.63, 392, 329.63, 261.63, 293.66, 349.23];

function ensureAudioContext() {
  if (!isSoundOn) return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.6;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freqStart, freqEnd, duration, type = "sine", volume = 0.2, delay = 0, channel = "sfx") {
  if (!isSoundOn) return;
  const channelVolume = channel === "music" ? gameSettings.musicVolume : gameSettings.sfxVolume;
  const effectiveVolume = volume * channelVolume;
  if (effectiveVolume <= 0.001) return;

  const ctxAudio = ensureAudioContext();
  if (!ctxAudio || !masterGain) return;

  const start = ctxAudio.currentTime + delay;
  const osc = ctxAudio.createOscillator();
  const gain = ctxAudio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, start);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + duration);
  }

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.linearRampToValueAtTime(effectiveVolume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function playJumpSound() {
  playTone(250, 520, 0.13, "triangle", 0.22);
}

function playFootstepSound() {
  playTone(130, 85, 0.055, "triangle", 0.09);
}

function playFallSound() {
  playTone(420, 140, 0.28, "sine", 0.14);
}

function playDefeatSound() {
  const now = performance.now();
  if (now - lastDefeatSoundTime < 300) return;
  lastDefeatSoundTime = now;
  playTone(240, 105, 0.22, "sawtooth", 0.16);
}

function playWinSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, freq, 0.22, "triangle", 0.22, idx * 0.1);
  });
}

function playGameOverSound() {
  const notes = [329.63, 293.66, 261.63, 220];
  notes.forEach((freq, idx) => {
    playTone(freq, freq * 0.94, 0.26, "sawtooth", 0.14, idx * 0.14);
  });
}

function startBgMusic() {
  if (!isSoundOn || !gameSettings.musicEnabled || bgMusicInterval !== null) return;
  ensureAudioContext();
  bgMusicInterval = setInterval(() => {
    if (!isSoundOn || !gameSettings.musicEnabled || !isGameRunning || isPaused || isLevelCompleted || isGameOver) return;
    const freq = BG_MELODY_FREQS[bgNoteIndex % BG_MELODY_FREQS.length];
    bgNoteIndex += 1;
    playTone(freq, freq, 0.26, "sine", 0.055, 0, "music");
  }, 340);
}

function stopBgMusic() {
  if (bgMusicInterval !== null) {
    clearInterval(bgMusicInterval);
    bgMusicInterval = null;
  }
}

// Phase 13 Celebration animation state (confetti, party poppers, stars, fireworks)
const CELEBRATION_COLORS = ["#ffd700", "#ff4d6d", "#4cc9f0", "#70e000", "#c77dff", "#ff9f1c"];
let celebrationFrameId = null;
let celebrationActive = false;
let confettiPieces = [];
let popperParticles = [];
let starParticles = [];
let fireworkParticles = [];
let fireworkCooldown = 0;
let lastCelebrationTime = 0;

function resizeCelebrationCanvas() {
  celebrationCanvas.width = window.innerWidth;
  celebrationCanvas.height = window.innerHeight;
}

function spawnPartyPopperBurst(originX, originY, dirX) {
  for (let i = 0; i < 24; i++) {
    const speed = 220 + Math.random() * 260;
    const angle = dirX > 0 ? -Math.PI * (0.15 + Math.random() * 0.32) : -Math.PI * (0.53 + Math.random() * 0.32);
    popperParticles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 5 + Math.random() * 5,
      color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
      life: 1.8 + Math.random() * 0.7
    });
  }
}

function spawnFireworkBurst() {
  const w = celebrationCanvas.width;
  const h = celebrationCanvas.height;
  const cx = w * (0.15 + Math.random() * 0.7);
  const cy = h * (0.12 + Math.random() * 0.28);
  const color = CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)];
  for (let i = 0; i < 18; i++) {
    const angle = (Math.PI * 2 * i) / 18;
    const speed = 75 + Math.random() * 90;
    fireworkParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color,
      life: 1.0 + Math.random() * 0.4
    });
  }
}

function startCelebration() {
  stopCelebration();
  resizeCelebrationCanvas();
  celebrationActive = true;
  lastCelebrationTime = 0;
  fireworkCooldown = 0.25;

  const w = celebrationCanvas.width;
  const h = celebrationCanvas.height;

  confettiPieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * w,
    y: Math.random() * -h,
    w: 7 + Math.random() * 6,
    h: 4 + Math.random() * 5,
    vy: 90 + Math.random() * 110,
    vx: -30 + Math.random() * 60,
    rot: Math.random() * Math.PI * 2,
    vRot: -3 + Math.random() * 6,
    color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)]
  }));

  starParticles = Array.from({ length: 24 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h * 0.85,
    r: 2 + Math.random() * 2.5,
    phase: Math.random() * Math.PI * 2
  }));

  popperParticles = [];
  fireworkParticles = [];
  spawnPartyPopperBurst(24, h - 24, 1);
  spawnPartyPopperBurst(w - 24, h - 24, -1);
  spawnFireworkBurst();

  celebrationFrameId = requestAnimationFrame(celebrationLoop);
}

function stopCelebration() {
  celebrationActive = false;
  if (celebrationFrameId !== null) {
    cancelAnimationFrame(celebrationFrameId);
    celebrationFrameId = null;
  }
  celebrationCtx.clearRect(0, 0, celebrationCanvas.width, celebrationCanvas.height);
}

function celebrationLoop(timestamp) {
  if (!celebrationActive) return;

  if (lastCelebrationTime === 0) {
    lastCelebrationTime = timestamp;
  }
  const dt = Math.min((timestamp - lastCelebrationTime) / 1000, 0.05);
  lastCelebrationTime = timestamp;

  const w = celebrationCanvas.width;
  const h = celebrationCanvas.height;
  celebrationCtx.clearRect(0, 0, w, h);

  // Sparkling stars
  for (const s of starParticles) {
    const alpha = 0.35 + 0.65 * Math.abs(Math.sin(timestamp * 0.003 + s.phase));
    celebrationCtx.fillStyle = `rgba(255, 243, 176, ${alpha})`;
    celebrationCtx.beginPath();
    celebrationCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    celebrationCtx.fill();
  }

  // Falling colourful confetti
  for (const c of confettiPieces) {
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.rot += c.vRot * dt;
    if (c.y > h + 20) {
      c.y = -15;
      c.x = Math.random() * w;
    }
    celebrationCtx.save();
    celebrationCtx.translate(c.x, c.y);
    celebrationCtx.rotate(c.rot);
    celebrationCtx.fillStyle = c.color;
    celebrationCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    celebrationCtx.restore();
  }

  // Party popper bursts (left & right)
  for (let i = popperParticles.length - 1; i >= 0; i--) {
    const p = popperParticles[i];
    p.vy += 380 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) {
      popperParticles.splice(i, 1);
      continue;
    }
    celebrationCtx.globalAlpha = Math.min(1, p.life);
    celebrationCtx.fillStyle = p.color;
    celebrationCtx.fillRect(p.x, p.y, p.size, p.size);
  }
  celebrationCtx.globalAlpha = 1;

  // Small celebratory fireworks
  fireworkCooldown -= dt;
  if (fireworkCooldown <= 0) {
    spawnFireworkBurst();
    fireworkCooldown = 1.1;
  }
  for (let i = fireworkParticles.length - 1; i >= 0; i--) {
    const f = fireworkParticles[i];
    f.vy += 90 * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.life -= dt;
    if (f.life <= 0) {
      fireworkParticles.splice(i, 1);
      continue;
    }
    celebrationCtx.globalAlpha = Math.max(0, f.life);
    celebrationCtx.fillStyle = f.color;
    celebrationCtx.beginPath();
    celebrationCtx.arc(f.x, f.y, 3, 0, Math.PI * 2);
    celebrationCtx.fill();
  }
  celebrationCtx.globalAlpha = 1;

  celebrationFrameId = requestAnimationFrame(celebrationLoop);
}

function renderLevelSelect() {
  levelGrid.innerHTML = "";
  for (const lvl of LEVELS) {
    const unlocked = lvl.id <= highestUnlockedLevel;
    const completed = lvl.id < highestUnlockedLevel;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "level-card-btn";
    btn.disabled = !unlocked;

    const titleSpan = document.createElement("span");
    titleSpan.className = "level-card-title";
    titleSpan.textContent = `Level ${lvl.id}: ${lvl.name}`;

    const metaSpan = document.createElement("span");
    metaSpan.className = "level-card-meta";
    metaSpan.textContent = lvl.timer
      ? `Difficulty: ${lvl.difficulty} • ${lvl.timer}s`
      : `Difficulty: ${lvl.difficulty}`;

    const record = levelRecords[lvl.id];
    const statusSpan = document.createElement("span");
    statusSpan.className = "level-card-status";
    if (!unlocked) {
      statusSpan.textContent = "Locked";
    } else if (record && record.bestStars > 0) {
      const starsStr = "★".repeat(record.bestStars) + "☆".repeat(3 - record.bestStars);
      statusSpan.textContent = `${starsStr} • Best: ${record.bestScore}`;
    } else if (completed) {
      statusSpan.textContent = "Completed • Replay";
    } else {
      statusSpan.textContent = "Unlocked • Play";
    }

    btn.appendChild(titleSpan);
    btn.appendChild(metaSpan);
    btn.appendChild(statusSpan);

    if (unlocked) {
      btn.addEventListener("click", () => startLevel(lvl.id));
    }
    levelGrid.appendChild(btn);
  }
}

function pauseGame() {
  if (!isGameRunning || isPaused || isLevelCompleted || isGameOver) return;
  isPaused = true;
  keys.left = false;
  keys.right = false;
  isPreparingBridge = false;
  bridgePreviewLength = 0;
  stopBgMusic();
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  pauseModal.hidden = false;
}

function resumeGame() {
  if (!isGameRunning || !isPaused) return;
  isPaused = false;
  pauseModal.hidden = true;
  lastTimestamp = 0;
  startBgMusic();
  animationFrameId = requestAnimationFrame(gameLoop);
}

function startLevel(level) {
  if (level < 1 || level > highestUnlockedLevel) return;
  stopCelebration();
  stopBgMusic();
  mainMenu.hidden = true;
  levelSelectScreen.hidden = true;
  settingsScreen.hidden = true;
  gameScreen.hidden = false;
  resetPlayer(level);
  lastTimestamp = 0;
  isGameRunning = true;
  bgNoteIndex = 0;
  startBgMusic();
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
  }
  animationFrameId = requestAnimationFrame(gameLoop);
}

function returnToMainMenu() {
  stopCelebration();
  stopBgMusic();
  isGameRunning = false;
  isPaused = false;
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  levelCompleteModal.hidden = true;
  gameOverModal.hidden = true;
  pauseModal.hidden = true;
  levelSelectScreen.hidden = true;
  settingsScreen.hidden = true;
  gameScreen.hidden = true;
  mainMenu.hidden = false;
}

function openLevelSelectFromModal() {
  stopCelebration();
  stopBgMusic();
  isGameRunning = false;
  isPaused = false;
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  levelCompleteModal.hidden = true;
  gameOverModal.hidden = true;
  pauseModal.hidden = true;
  gameScreen.hidden = true;
  renderLevelSelect();
  levelSelectScreen.hidden = false;
}

// PLAY GAME: hide menu, show game screen, and start Level 1
playButton.addEventListener("click", () => startLevel(1));

// PAUSE & RESUME controls
pauseButton.addEventListener("click", pauseGame);
resumeButton.addEventListener("click", resumeGame);
pauseRestartButton.addEventListener("click", () => startLevel(currentLevel));
pauseBackButton.addEventListener("click", returnToMainMenu);

// BACK TO MENU: stop game loop, hide game screen, and return to main menu
backButton.addEventListener("click", returnToMainMenu);
completionBackButton.addEventListener("click", returnToMainMenu);
levelSelectBackButton.addEventListener("click", returnToMainMenu);

// REPLAY LEVEL & BACK TO LEVEL SELECTION from victory modal
replayLevelButton.addEventListener("click", () => startLevel(currentLevel));
victoryLevelSelectButton.addEventListener("click", openLevelSelectFromModal);

// RESTART LEVEL & BACK TO LEVEL SELECTION from Game Over modal
restartLevelButton.addEventListener("click", () => startLevel(currentLevel));
gameOverLevelSelectButton.addEventListener("click", openLevelSelectFromModal);

// NEXT LEVEL: advance Level 1 through Level 10
nextLevelButton.addEventListener("click", () => {
  if (currentLevel < LEVELS.length) {
    startLevel(currentLevel + 1);
  }
});

// SELECT LEVEL: open 10-level selection screen
levelButton.addEventListener("click", () => {
  renderLevelSelect();
  mainMenu.hidden = true;
  levelSelectScreen.hidden = false;
});

// HOW TO PLAY: display basic game instructions
instructionsButton.addEventListener("click", () => {
  alert(
    "How to Play:\n\n" +
    "- Build sturdy bridges across the gaps between platforms.\n" +
    "- Guide your character safely to the golden destination.\n" +
    "- Avoid falling into the goblin territory below!"
  );
});

function syncSettingsUI() {
  soundButton.textContent = isSoundOn ? "SOUND: ON" : "SOUND: OFF";
  masterSoundToggle.textContent = isSoundOn ? "ON" : "OFF";
  masterSoundToggle.classList.toggle("off", !isSoundOn);

  bgMusicToggle.textContent = gameSettings.musicEnabled ? "ON" : "OFF";
  bgMusicToggle.classList.toggle("off", !gameSettings.musicEnabled);

  const musicPct = Math.round(gameSettings.musicVolume * 100);
  musicVolumeSlider.value = String(musicPct);
  musicVolumeValue.textContent = `${musicPct}%`;

  const sfxPct = Math.round(gameSettings.sfxVolume * 100);
  sfxVolumeSlider.value = String(sfxPct);
  sfxVolumeValue.textContent = `${sfxPct}%`;

  const isFs = Boolean(document.fullscreenElement);
  fullscreenToggle.textContent = isFs ? "ON" : "OFF";
  fullscreenToggle.classList.toggle("off", !isFs);
}

function setMasterSound(enabled) {
  isSoundOn = enabled;
  gameSettings.masterSound = enabled;
  saveSettings(gameSettings);
  syncSettingsUI();

  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(isSoundOn ? 0.6 : 0, audioCtx.currentTime);
  }
  if (!isSoundOn) {
    stopBgMusic();
  } else if (isGameRunning && !isPaused && !isLevelCompleted && !isGameOver) {
    startBgMusic();
  }
}

// SOUND: toggle between ON and OFF text and mute/unmute audio
soundButton.addEventListener("click", () => setMasterSound(!isSoundOn));

// SETTINGS SCREEN navigation and controls
settingsButton.addEventListener("click", () => {
  syncSettingsUI();
  mainMenu.hidden = true;
  settingsScreen.hidden = false;
});

settingsBackButton.addEventListener("click", returnToMainMenu);
masterSoundToggle.addEventListener("click", () => setMasterSound(!isSoundOn));

bgMusicToggle.addEventListener("click", () => {
  gameSettings.musicEnabled = !gameSettings.musicEnabled;
  saveSettings(gameSettings);
  syncSettingsUI();
  if (!gameSettings.musicEnabled) {
    stopBgMusic();
  } else if (isSoundOn && isGameRunning && !isPaused && !isLevelCompleted && !isGameOver) {
    startBgMusic();
  }
});

musicVolumeSlider.addEventListener("input", () => {
  gameSettings.musicVolume = Number(musicVolumeSlider.value) / 100;
  saveSettings(gameSettings);
  syncSettingsUI();
});

sfxVolumeSlider.addEventListener("input", () => {
  gameSettings.sfxVolume = Number(sfxVolumeSlider.value) / 100;
  saveSettings(gameSettings);
  syncSettingsUI();
});

fullscreenToggle.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
});

document.addEventListener("fullscreenchange", syncSettingsUI);

resetProgressButton.addEventListener("click", () => {
  const confirmed = confirm(
    "Reset all saved game progress? This will lock Levels 2–10 and clear your saved best scores and stars. Your settings will be kept."
  );
  if (!confirmed) return;

  highestUnlockedLevel = 1;
  saveUnlockedProgress(1);
  Object.keys(levelRecords).forEach((k) => delete levelRecords[k]);
  saveLevelRecords(levelRecords);
  score = 0;
  renderLevelSelect();
  alert("Game progress has been reset.");
});

// Initialize settings UI from localStorage on page load
syncSettingsUI();
