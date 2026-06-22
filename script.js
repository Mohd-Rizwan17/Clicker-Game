const main = document.querySelector("main");
const overlay = document.querySelector("#overlay");
const finalScore = document.querySelector("#finalScore");

const btn = document.querySelector("#startBtn");
const timer = document.querySelector("#timer");
const scores = document.querySelector("#score");

const box = document.createElement("div");
box.classList.add("box");

let interval, gameTimeout;

let time = 0;
let score = 0;
let penalty = 0;
let totalClicks = 10;

let isGameActive = false;

let combo = 0;
let lastClickTime = 0;

let speed = 0.2;

const randomColor = () => {
  let r = Math.floor(Math.random() * 180) + 75;
  let g = Math.floor(Math.random() * 180) + 75;
  let b = Math.floor(Math.random() * 180) + 75;
  return `rgb(${r}, ${g}, ${b})`;
};

const randomBox = () => {
  box.style.backgroundColor = randomColor();
  box.style.boxShadow = `0 0 20px ${box.style.backgroundColor}`;

  box.style.transition = `top ${speed}s linear, left ${speed}s linear`;

  let boxSize = box.offsetWidth;

  let mainH = main.clientHeight - boxSize;
  let mainW = main.clientWidth - boxSize;

  const rY = Math.random() * mainH;
  const rX = Math.random() * mainW;

  box.style.top = `${rY}px`;
  box.style.left = `${rX}px`;

  if (!box.parentNode) main.append(box);
};

const updateScoreUI = () => {
  scores.textContent = `Score: ${score} | Miss: ${penalty} | Left: ${totalClicks}`;
};

const startGame = () => {
  time = 0;
  score = 0;
  penalty = 0;
  totalClicks = 10;
  combo = 0;
  speed = 0.2;

  isGameActive = true;

  timer.textContent = time;
  updateScoreUI();

  overlay.style.display = "none";
  btn.style.display = "none";

  randomBox();

  interval = setInterval(() => {
    time++;
    timer.textContent = time;
  }, 1000);

  gameTimeout = setTimeout(endGame, 10000);
};

const endGame = () => {
  clearInterval(interval);
  clearTimeout(gameTimeout);
  isGameActive = false;

  box.remove();

  finalScore.textContent = `Score: ${score} | Miss: ${penalty}`;
  overlay.style.display = "flex";

  btn.textContent = "Restart Game";
  btn.style.display = "block";
};

btn.addEventListener("click", startGame);

box.addEventListener("click", (e) => {
  if (!isGameActive) return;

  e.stopPropagation();

  totalClicks--;

  let now = Date.now();
  if (now - lastClickTime < 500) {
    combo++;
  } else {
    combo = 1;
  }
  lastClickTime = now;

  score += combo;

  if (speed > 0.05) {
    speed -= 0.01;
  }

  updateScoreUI();
  randomBox();
});

main.addEventListener("click", () => {
  if (!isGameActive) return;

  totalClicks--;

  penalty++;

  score = Math.max(0, score - 1);

  combo = 0;

  updateScoreUI();
});
