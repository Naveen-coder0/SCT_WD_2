let seconds = 0;
let minutes = 0;
let milliseconds = 0;
let interval = null;

function updateDisplay() {
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

  document.getElementById("display").innerText =
    `${m}:${s}:${ms}`;
}

function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    milliseconds++;

    if (milliseconds == 100) {
      milliseconds = 0;
      seconds++;
    }

    if (seconds == 60) {
      seconds = 0;
      minutes++;
    }

    updateDisplay();
  }, 10);
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  seconds = 0;
  minutes = 0;
  milliseconds = 0;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function lapTime() {
  let lap = document.createElement("li");
  lap.innerText = document.getElementById("display").innerText;
  document.getElementById("laps").appendChild(lap);
}