const choices = ["pierre", "feuille", "ciseaux"];
const winsAgainst = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };
const buttons = document.querySelectorAll("[data-choice]");
const result = document.getElementById("round-result");
const history = document.getElementById("history");
let playerScore = 0;
let computerScore = 0;
let finished = false;

function updateScores() {
  document.getElementById("player-score").textContent = String(playerScore);
  document.getElementById("computer-score").textContent = String(computerScore);
}
function play(player) {
  if (finished) return;
  const computer = choices[Math.floor(Math.random() * choices.length)];
  let outcome;
  if (player === computer) {
    outcome = "Égalité";
  } else if (winsAgainst[player] === computer) {
    playerScore++;
    outcome = "Gagné";
  } else {
    computerScore++;
    outcome = "Perdu";
  }
  const message = outcome + " · Vous : " + player + " · Ordinateur : " + computer;
  result.textContent = message;
  const item = document.createElement("li");
  item.textContent = message;
  history.appendChild(item);
  document.getElementById("empty").hidden = true;
  updateScores();
  if (playerScore === 5 || computerScore === 5) {
    finished = true;
    result.textContent += playerScore === 5 ? " — Vous remportez la partie !" : " — L’ordinateur remporte la partie.";
    buttons.forEach(function (button) { button.disabled = true; });
  }
}
buttons.forEach(function (button) {
  button.addEventListener("click", function () { play(button.dataset.choice); });
});
document.getElementById("reset").addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;
  finished = false;
  history.textContent = "";
  document.getElementById("empty").hidden = false;
  result.textContent = "Choisissez pour commencer.";
  buttons.forEach(function (button) { button.disabled = false; });
  updateScores();
});
