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

function drawDecorations() {
  // Left platform decorations
  drawMushroom(72, 320);
  drawMushroom(265, 320);
  drawFlower(195, 320, "#ff70a6");
  drawFlower(220, 320, "#ffbe0b");
  drawRock(245, 320, 1.1);

  // Right platform decorations
  drawRock(635, 320, 1.2);
  drawFlower(665, 320, "#9b5de5");
  drawMushroom(705, 320);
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

// Level 1 platforms
const platforms = [
  { x: 40, y: 320, width: 260, height: 115 },
  { x: 600, y: 320, width: 260, height: 115 }
];

// Player state (x is horizontal center, y is bottom/feet position)
const player = {
  x: 135,
  y: 320,
  width: 24,
  height: 50,
  speed: 320, // pixels per second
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
const MIN_BRIDGE_LENGTH = 300;
const MAX_BRIDGE_LENGTH = 320;
let activePlatformIndex = 0;
const placedBridges = [];

const PORTAL = { x: 775, y: 320, radiusX: 24, height: 64 };
let isLevelCompleted = false;

let isGameRunning = false;
let animationFrameId = null;
let lastTimestamp = 0;

function resetPlayer() {
  player.x = 135;
  player.y = 320;
  player.vy = 0;
  player.isOnGround = true;
  keys.left = false;
  keys.right = false;
  isPreparingBridge = false;
  bridgePreviewLength = 0;
  activePlatformIndex = 0;
  placedBridges.length = 0;
  isLevelCompleted = false;
  if (levelCompleteModal) {
    levelCompleteModal.hidden = true;
  }
}

function resolveSurfaceCollisions(prevBottom, halfWidth) {
  const landingSurfaces = [...platforms, ...placedBridges];

  for (let i = 0; i < landingSurfaces.length; i++) {
    const surface = landingSurfaces[i];
    const playerLeft = player.x - halfWidth;
    const playerRight = player.x + halfWidth;
    const playerBottom = player.y;
    const surfaceTop = surface.y;

    const withinSurfaceX = playerRight > surface.x && playerLeft < surface.x + surface.width;
    const fallingOntoTop = player.vy >= 0 && prevBottom <= surfaceTop + 4 && playerBottom >= surfaceTop;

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

function checkPortalReached() {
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

    const finalScore = 100 + (placedBridges.length > 0 ? 50 : 0);
    finalScoreText.textContent = `Final Score: ${finalScore}`;
    levelCompleteModal.hidden = false;
  }
}

function updatePlayer(dt) {
  if (isLevelCompleted) return;

  const halfWidth = player.width / 2;
  const firstPlatform = platforms[0];
  const secondPlatform = platforms[1];

  const prevX = player.x;
  const onFirstPlatform =
    player.isOnGround &&
    player.y === firstPlatform.y &&
    prevX + halfWidth > firstPlatform.x &&
    prevX - halfWidth < firstPlatform.x + firstPlatform.width;
  const onSecondPlatform =
    player.isOnGround &&
    player.y === secondPlatform.y &&
    prevX + halfWidth > secondPlatform.x &&
    prevX - halfWidth < secondPlatform.x + secondPlatform.width;

  // 1. Horizontal movement
  let direction = 0;
  if (keys.left && !keys.right) {
    direction = -1;
  } else if (keys.right && !keys.left) {
    direction = 1;
  }

  player.x += direction * player.speed * dt;

  // Prevent walking off the outer edges when standing on the outer platforms
  if (onFirstPlatform && player.x < firstPlatform.x + halfWidth) {
    player.x = firstPlatform.x + halfWidth;
  }
  if (onSecondPlatform && player.x > secondPlatform.x + secondPlatform.width - halfWidth) {
    player.x = secondPlatform.x + secondPlatform.width - halfWidth;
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

  // 2. Vertical movement & gravity
  const prevBottom = player.y;
  player.vy += player.gravity * dt;
  player.y += player.vy * dt;
  player.isOnGround = false;

  // Resolve vertical landing on platforms and all placed bridges when falling from above
  resolveSurfaceCollisions(prevBottom, halfWidth);

  // Update bridge preview length smoothly while E is held
  if (isPreparingBridge) {
    bridgePreviewLength = Math.min(bridgePreviewLength + 200 * dt, MAX_BRIDGE_LENGTH);
  } else {
    bridgePreviewLength = 0;
  }

  // Keep player within the bottom canvas boundary (without allowing mid-water jumps)
  if (player.y > canvas.height) {
    player.y = canvas.height;
    player.vy = 0;
  }

  checkPortalReached();
}

// Place a permanent wooden bridge if the preview reaches the next platform
function placeBridge() {
  if (bridgePreviewLength >= MIN_BRIDGE_LENGTH) {
    const p = platforms[activePlatformIndex];
    const startX = activePlatformIndex === 0 ? p.x + p.width : p.x - bridgePreviewLength;
    placedBridges.push({
      x: startX,
      y: p.y,
      width: bridgePreviewLength,
      height: 14
    });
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
  const startX = activePlatformIndex === 0 ? p.x + p.width : p.x - bridgePreviewLength;
  const startY = p.y;

  ctx.save();
  ctx.globalAlpha = 0.78;

  // Wooden plank preview
  ctx.fillStyle = "#9c6644";
  ctx.fillRect(startX, startY, bridgePreviewLength, plankHeight);

  // Dashed outline turns green once the bridge reaches the next platform
  ctx.strokeStyle = bridgePreviewLength >= MIN_BRIDGE_LENGTH ? "#70e000" : "#f4c430";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.strokeRect(startX, startY, bridgePreviewLength, plankHeight);

  ctx.restore();
}

// Draw the complete Level 1 scene
function drawScene() {
  drawSkyAndClouds();
  drawMountains();
  drawForestLayer();
  drawRiver();
  platforms.forEach((p) => drawPlatform(p.x, p.y, p.width, p.height));
  drawPlacedBridges();
  drawBridgePreview();
  drawDecorations();
  drawPortal(775, 320);
  drawPlayer(player.x, player.y);
  drawMagicalParticles();
}

function gameLoop(timestamp) {
  if (!isGameRunning) return;

  if (lastTimestamp === 0) {
    lastTimestamp = timestamp;
  }
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
  lastTimestamp = timestamp;

  updatePlayer(dt);
  drawScene();
  animationFrameId = requestAnimationFrame(gameLoop);
}

// Keyboard controls: ArrowLeft/A, ArrowRight/D, Spacebar to jump, and E to preview bridge
window.addEventListener("keydown", (e) => {
  if (!isGameRunning) return;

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
    }
  }
});

window.addEventListener("keyup", (e) => {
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
const gameScreen = document.getElementById("gameScreen");
const playButton = document.getElementById("playButton");
const levelButton = document.getElementById("levelButton");
const instructionsButton = document.getElementById("instructionsButton");
const soundButton = document.getElementById("soundButton");
const backButton = document.getElementById("backButton");
const levelCompleteModal = document.getElementById("levelCompleteModal");
const finalScoreText = document.getElementById("finalScoreText");
const nextLevelButton = document.getElementById("nextLevelButton");
const completionBackButton = document.getElementById("completionBackButton");

let isSoundOn = true;

function returnToMainMenu() {
  isGameRunning = false;
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  levelCompleteModal.hidden = true;
  gameScreen.hidden = true;
  mainMenu.hidden = false;
}

// PLAY GAME: hide menu, show game screen, and start the game loop
playButton.addEventListener("click", () => {
  mainMenu.hidden = true;
  gameScreen.hidden = false;
  resetPlayer();
  lastTimestamp = 0;
  isGameRunning = true;
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
  }
  animationFrameId = requestAnimationFrame(gameLoop);
});

// BACK TO MENU: stop game loop, hide game screen, and return to main menu
backButton.addEventListener("click", returnToMainMenu);
completionBackButton.addEventListener("click", returnToMainMenu);

// NEXT LEVEL: Level 2 coming soon
nextLevelButton.addEventListener("click", () => {
  alert("Level 2 is coming soon!");
});

// SELECT LEVEL: temporary Coming Soon message
levelButton.addEventListener("click", () => {
  alert("Coming Soon! Level selection will be available in a future update.");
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

// SOUND: toggle between ON and OFF text
soundButton.addEventListener("click", () => {
  isSoundOn = !isSoundOn;
  soundButton.textContent = isSoundOn ? "SOUND: ON" : "SOUND: OFF";
});
