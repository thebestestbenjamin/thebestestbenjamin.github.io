var style = document.createElement("style");
style.textContent = `
  #skate-game{box-sizing:border-box;width:min(840px,calc(100% - 32px));margin:20px auto;padding:18px;background:#111827;color:white;border-radius:12px;font:16px Arial;text-align:center}
  #skate-game h2{margin:0 0 8px}
  #skate-game p{margin:0 0 14px;color:#cbd5e1}
  #skate-game canvas{display:block;width:100%;height:auto;border:3px solid #475569;border-radius:12px;touch-action:manipulation}
  #skate-game .home{display:inline-block;margin-top:14px;padding:10px 16px;border-radius:8px;background:#f97316;color:white;text-decoration:none;font-weight:bold}
  #skate-game .home:hover{background:#ea580c}
`;
document.head.appendChild(style);

var app = document.createElement("section");
app.id = "skate-game";
app.innerHTML = `
  <h2>Skate Game</h2><p>Press Space or tap to jump.</p>
  <canvas id="game" width="800" height="400"></canvas>
  <p>Tap or press Space to restart after a crash.</p>
  <a class="home" href="index.html">Back to homepage</a>`;
document.body.insertBefore(app, document.body.firstChild);

var canvas = document.getElementById("game");
var ctx = canvas.getContext("2d");
var y = 290, height = 0, jumpSpeed = 0, cone = 800, score = 0, over = false;

function jump() {
  if (over) {
    y = 290; height = 0; jumpSpeed = 0; cone = 800; score = 0; over = false;
  } else if (jumpSpeed === 0) {
    jumpSpeed = 12;
  }
}

document.addEventListener("keydown", function (event) {
  if (event.code === "Space") { event.preventDefault(); jump(); }
});
canvas.onclick = jump;

function loop() {
  if (!over) {
    cone -= 5;
    if (cone < -40) { cone = 800 + Math.random() * 300; score++; }

    if (jumpSpeed) {
      height += jumpSpeed;
      if (height >= 144) jumpSpeed = -8;
      if (height <= 0) { height = 0; jumpSpeed = 0; }
      y = 290 - height;
    }

    if (cone < 90 && cone > 10 && y + 40 > 280) over = true;
  }

  ctx.fillStyle = "#7dd3fc";
  ctx.fillRect(0, 0, 800, 400);
  ctx.fillStyle = "#64748b";
  ctx.fillRect(0, 330, 800, 70);
  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.moveTo(cone + 20, 280); ctx.lineTo(cone + 40, 330); ctx.lineTo(cone, 330);
  ctx.fill();
  ctx.fillStyle = "#2563eb";
  ctx.fillRect(50, y, 40, 40);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(42, y + 40, 56, 8);
  ctx.fillStyle = "#111827";
  ctx.font = "bold 20px Arial";
  ctx.fillText("Score: " + score, 20, 30);

  if (over) {
    ctx.textAlign = "center";
    ctx.font = "bold 32px Arial";
    ctx.fillText("Game Over", 400, 180);
    ctx.font = "20px Arial";
    ctx.fillText("Tap or press Space to restart", 400, 220);
    ctx.textAlign = "left";
  }
  requestAnimationFrame(loop);
}

loop();
