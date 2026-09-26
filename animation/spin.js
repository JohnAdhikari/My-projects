let currentDuration = 0.08; 
let isSpinning = false;

function spin() {
let box = document.querySelector(".box");
let btn = document.getElementById("toggleButton");
let controls = document.querySelector(".controls");

if (!isSpinning) {
  box.style.animation = `spin ${currentDuration}s linear infinite`;

  controls.innerHTML = `
    <button onclick="addTime()" class="btn">Add time</button>
    <button onclick="removeTime()" class="btn">Remove time</button>
  `;
  isSpinning = true;
  btn.innerHTML = "Click to stop";
} else {
  box.style.animation = "";
  isSpinning = false;
  btn.innerHTML = "Click to spin";
  controls.innerHTML = "";
}
}

function addTime() {
let box = document.querySelector(".box");
currentDuration += 0.1;
box.style.animation = `spin ${currentDuration}s linear infinite`;
}

function removeTime() {
let box = document.querySelector(".box");
if (currentDuration > 0.1) {
  currentDuration -= 0.1;
  box.style.animation = `spin ${currentDuration}s linear infinite`;
}
}