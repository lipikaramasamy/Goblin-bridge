// 1. Get the canvas element from index.html
const canvas = document.getElementById("gameCanvas");

// 2. Initialize the 2D drawing context
const ctx = canvas.getContext("2d");

// 3. Draw the light blue sky across the entire canvas
ctx.fillStyle = "#87ceeb";
ctx.fillRect(0, 0, canvas.width, canvas.height);

// 4. Draw the green ground along the bottom
ctx.fillStyle = "#3a9d44";
ctx.fillRect(0, 420, canvas.width, 80);

// 5. Draw two brown platforms with a gap between them
ctx.fillStyle = "#8b5a2b";
// Left platform (from x = 50 to x = 300)
ctx.fillRect(50, 320, 250, 100);
// Right platform (from x = 600 to x = 850, leaving a gap from 300 to 600)
ctx.fillRect(600, 320, 250, 100);

// 6. Draw a simple blue rectangle as the player placeholder on the left platform
ctx.fillStyle = "#1e90ff";
ctx.fillRect(100, 270, 40, 50);

// 7. Draw a golden rectangle as the destination on the right platform
ctx.fillStyle = "#ffd700";
ctx.fillRect(760, 260, 45, 60);
