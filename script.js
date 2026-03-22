let number, score = 0, level = 1, max = 50, player = "";

function startGame() {
  player = document.getElementById("playerName").value;
  if (!player) {
    alert("اكتب اسمك!");
    return;
  }

  document.getElementById("startScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.add("active");

  document.getElementById("welcome").textContent = " Hello " + player + "👋";

  let best = localStorage.getItem("bestScore") || 0;
  document.getElementById("best").textContent = best;

  newRound();
}

function newRound() {
  number = Math.floor(Math.random()*max)+1;
}

function check() {
  let guess = Number(document.getElementById("guess").value);

  if (!guess) return;

  if (guess === number) {
    score += 10;
    level++;
    max += 50;

    document.getElementById("msg").textContent = "🔥 Level Up!";
    document.body.style.background = "#00c853";

    setTimeout(() => {
      document.body.style.background = "linear-gradient(135deg, #141e30, #243b55)";
    }, 300);

    update();
    newRound();
  } 
  else if (guess < number) {
    document.getElementById("msg").textContent = "⬆️ أكبر";
  } 
  else {
    document.getElementById("msg").textContent = "⬇️ أصغر";
  }
}

function update() {
  document.getElementById("score").textContent = score;
  document.getElementById("level").textContent = level;

  let best = localStorage.getItem("bestScore") || 0;

  if (score > best) {
    localStorage.setItem("bestScore", score);
    document.getElementById("best").textContent = score;
  }
}

function resetGame() {
  score = 0;
  level = 1;
  max = 50;
  update();
  newRound();
  document.getElementById("msg").textContent = "🔄 بدأنا من جديد!";
}
