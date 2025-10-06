let timerDisplay = document.getElementById("timer");
let timerInterval;

function startTimer(seconds) {
  clearInterval(timerInterval);
  let timeLeft = seconds;
  timerDisplay.classList.remove("red");

  timerInterval = setInterval(() => {
    timerDisplay.textContent = "Timer: " + timeLeft + "s";
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timerInterval);
      timerDisplay.textContent = "Time's up!";
      timerDisplay.classList.add("red");
    }
  }, 1000);
}
