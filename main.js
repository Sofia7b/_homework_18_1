const timeLabelEl = document.querySelector(".time-label");
const startButton = document.querySelector(".btn-start");
const pauseButton = document.querySelector(".btn-pause");

let timeLeft = 85;
let timeId = null;

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const timeComponents = [minutes, seconds]
    .map((component) => String(component).padStart(2, "0"))
    .join(":");

  timeLabelEl.textContent = timeComponents;
}

function startTimer() {
  if (timeId !== null) return;

  timeId = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timeId);
      timeId = null;
      return;
    }

    timeLeft--;
    updateTimer();
  }, 1000);
}
function pauseTimer() {
  if (timeId !== null) {
    clearInterval(timeId);
    timeId = null;
  }
}

updateTimer();
startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
