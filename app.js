let userSeq = [];
let gameSeq = [];
let level = 0;
let started = false;
const btns = ["red", "yellow", "green", "purple"];
const h1 = document.querySelector("h1");
const h2 = document.querySelector("h2");

document.addEventListener("keypress", () => {
  if (!started) {
    started = true;
    levelUp();
  }
});

function flash(btn) {
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 250);
}

function playSound(color) {
  const audio = new Audio(`sounds/${color}.mp3`);
  audio.play();
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;
  const randIndex = Math.floor(Math.random() * btns.length);
  const randColor = btns[randIndex];
  const randBtn = document.querySelector(`.${randColor}`);
  flash(randBtn);
  playSound(randColor);
  gameSeq.push(randColor);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    playSound("wrong");
    h2.innerHTML = `Game Over! Your Score: ${level}.<br>Press any key to restart`;
    document.body.classList.add("game-over");
    setTimeout(() => document.body.classList.remove("game-over"), 700);
    navigator.vibrate?.(200);
    reset();
  }
}

function btnPress() {
  flash(this);
  playSound(this.id);
  userSeq.push(this.id);
  checkAns(userSeq.length - 1);
}

document.querySelectorAll(".btn").forEach(btn =>
  btn.addEventListener("click", btnPress)
);

function reset() {
  started = false;
  level = 0;
  gameSeq = [];
  userSeq = [];
}
