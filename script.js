var seconds = 0;
var minutes = 0;
var hours = 0;
var timerInterval;
var isRunning = false;

function updateDisplay() {
  var h = hours < 10 ? "0" + hours : hours;
  var m = minutes < 10 ? "0" + minutes : minutes;
  var s = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("display").innerHTML = h + ":" + m + ":" + s;
}

function tick() {
  seconds = seconds + 1;

  if (seconds === 60) {
    seconds = 0;
    minutes = minutes + 1;
  }

  if (minutes === 60) {
    minutes = 0;
    hours = hours + 1;
  }

  updateDisplay();
}

function startTimer() {
  if (isRunning === false) {
    timerInterval = setInterval(tick, 1000);
    isRunning = true;
  }
}

function stopTimer() {
  clearInterval(timerInterval);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}
