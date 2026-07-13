const GAME_DURATION = 30_000;
const STARTING_MOVE_DELAY = 1_400;
const SPEED_UP_PER_POINT = 45;
const MINIMUM_MOVE_DELAY = 550;

const gameArea = document.querySelector("#gameArea");
const heart = document.querySelector("#heart");
const startPanel = document.querySelector("#startPanel");
const resultPanel = document.querySelector("#resultPanel");
const startButton = document.querySelector("#startButton");
const replayButton = document.querySelector("#replayButton");
const timeDisplay = document.querySelector("#time");
const scoreDisplay = document.querySelector("#score");
const finalScoreDisplay = document.querySelector("#finalScore");
const resultMessage = document.querySelector("#resultMessage");

let isPlaying = false;
let score = 0;
let endTime = 0;
let countdownTimer;
let heartMoveTimer;

function getMoveDelay() {
  return Math.max(
    MINIMUM_MOVE_DELAY,
    STARTING_MOVE_DELAY - score * SPEED_UP_PER_POINT,
  );
}

function moveHeart() {
  if (!isPlaying) {
    return;
  }

  const maximumX = Math.max(0, gameArea.clientWidth - heart.offsetWidth);
  const maximumY = Math.max(0, gameArea.clientHeight - heart.offsetHeight);

  heart.style.left = `${Math.floor(Math.random() * (maximumX + 1))}px`;
  heart.style.top = `${Math.floor(Math.random() * (maximumY + 1))}px`;
}

function scheduleHeartMove() {
  window.clearTimeout(heartMoveTimer);
  heartMoveTimer = window.setTimeout(() => {
    moveHeart();
    scheduleHeartMove();
  }, getMoveDelay());
}

function getResultMessage(finalScore) {
  if (finalScore <= 5) {
    return "每一次尝试，都让我更喜欢你一点。";
  }

  if (finalScore <= 12) {
    return "你抓住了好多爱心，也抓住了我的目光。";
  }

  if (finalScore <= 20) {
    return "心动加速！你离我的心越来越近了。";
  }

  return "满分心动！我的心早就被你抓住啦。";
}

function endGame() {
  if (!isPlaying) {
    return;
  }

  isPlaying = false;
  window.clearInterval(countdownTimer);
  window.clearTimeout(heartMoveTimer);

  timeDisplay.textContent = "0";
  heart.hidden = true;
  finalScoreDisplay.textContent = String(score);
  resultMessage.textContent = getResultMessage(score);
  resultPanel.hidden = false;
  replayButton.focus();
}

function updateCountdown() {
  const remainingMilliseconds = Math.max(0, endTime - Date.now());
  timeDisplay.textContent = String(Math.ceil(remainingMilliseconds / 1_000));

  if (remainingMilliseconds === 0) {
    endGame();
  }
}

function startGame() {
  window.clearInterval(countdownTimer);
  window.clearTimeout(heartMoveTimer);

  isPlaying = true;
  score = 0;
  endTime = Date.now() + GAME_DURATION;

  scoreDisplay.textContent = "0";
  timeDisplay.textContent = "30";
  startPanel.hidden = true;
  resultPanel.hidden = true;
  heart.hidden = false;

  moveHeart();
  scheduleHeartMove();
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 100);
}

function catchHeart() {
  if (!isPlaying) {
    return;
  }

  score += 1;
  scoreDisplay.textContent = String(score);
  moveHeart();
  scheduleHeartMove();
}

startButton.addEventListener("click", startGame);
replayButton.addEventListener("click", startGame);
heart.addEventListener("click", catchHeart);
window.addEventListener("resize", moveHeart);
