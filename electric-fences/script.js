// Background electric spark canvas
const canvas = document.getElementById("spark-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function drawBolt(x1, y1, x2, y2) {
  const segments = 8;
  let x = x1;
  let y = y1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (let i = 1; i <= segments; i++) {
    const t = i / segments;
    const nx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 40;
    const ny = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 40;
    ctx.lineTo(nx, ny);
  }
  ctx.strokeStyle = `rgba(244, 255, 66, ${0.5 + Math.random() * 0.5})`;
  ctx.lineWidth = 1.5;
  ctx.shadowColor = "#f4ff42";
  ctx.shadowBlur = 12;
  ctx.stroke();
}

function spawnBolt() {
  const x1 = Math.random() * canvas.width;
  const y1 = Math.random() * canvas.height;
  const angle = Math.random() * Math.PI * 2;
  const len = 60 + Math.random() * 120;
  const x2 = x1 + Math.cos(angle) * len;
  const y2 = y1 + Math.sin(angle) * len;
  drawBolt(x1, y1, x2, y2);
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (Math.random() < 0.08) {
    spawnBolt();
  }
  requestAnimationFrame(loop);
}
loop();

// Joule simulator
const slider = document.getElementById("joule-slider");
const valueEl = document.getElementById("joule-value");
const labelEl = document.getElementById("joule-label");
const bolt = document.getElementById("sim-bolt");

const labels = {
  1: "Small garden / pet containment",
  2: "Small garden / pet containment",
  3: "Backyard poultry & small livestock",
  4: "Backyard poultry & small livestock",
  5: "Standard cattle & horse pasture",
  6: "Standard cattle & horse pasture",
  7: "Long-range multi-wire farm fencing",
  8: "Long-range multi-wire farm fencing",
  9: "Heavy-duty perimeter / predator control",
  10: "Heavy-duty perimeter / predator control",
};

function updateSimulator() {
  const val = slider.value;
  valueEl.textContent = val;
  labelEl.textContent = labels[val];
  const speed = Math.max(0.4, 1.6 - val * 0.12);
  bolt.style.animationDuration = `${speed}s`;
}
slider.addEventListener("input", updateSimulator);
updateSimulator();

// FAQ accordion
document.querySelectorAll(".accordion-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const content = item.querySelector(".accordion-content");
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".accordion-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      openItem.querySelector(".accordion-content").style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});
