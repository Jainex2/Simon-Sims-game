let userS = [];
let goalS = [];
let btns = ["yellow", "red", "blue", "green"];
let levels = 0;
let started = false;
let highestScore = localStorage.getItem("highestScore") ? parseInt(localStorage.getItem("highestScore")) : 0;
h2 = document.querySelector("h2");
// let btn = document.getElementsByTagName("button");
let allBtns = document.querySelectorAll(".btn");
let h3 = document.querySelector("h3");

document.addEventListener("keypress", function (e) {
  // Start game with any key
  if (started == false && isNaN(parseInt(e.key))) {
    started = true;
    levelUp();
  }
  // Handle number keys 1-4 for button control
  if (started) {
    let keyNum = parseInt(e.key);
    if (keyNum >= 1 && keyNum <= 4) {
      let colorIdx = keyNum - 1;
      let btnColor = btns[colorIdx];
      let btn = document.getElementById(btnColor);
      handleButtonPress(btn, btnColor);
    }
  }
});

function levelUp() {
  userS = [];
  levels++;

  h2.innerText = `Level ${levels}`;

  let randIdx = Math.floor(Math.random() * 4);
  let randColor = btns[randIdx];
  let randBtn = document.getElementById(randColor);
  // console.log("Random color:", randColor);
  goalS.push(randColor);

  console.log(goalS);

  gameFlash(randBtn);
}
function gameFlash(btn) {
    // console.log("Inside gameFlash");
  btn.classList.add("flash");
  btn.classList.add("gameFlash");
  setTimeout(()=> {
    btn.classList.remove("flash");
    btn.classList.remove("gameFlash");
  }, 150);
}
function userFlash(btn) {
    // console.log("Inside userFlash");
  btn.classList.add("userFlash");
  setTimeout(() => {
    btn.classList.remove("userFlash");
  }, 150);
}
function checkAns(idx) {
  if (userS[idx] === goalS[idx]) {
    if (userS.length == goalS.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    started = false;
    if (levels > highestScore) {
      highestScore = levels;
      localStorage.setItem("highestScore", highestScore);
    }
    h3.innerText = `Highest Score: ${highestScore}`;
    h2.innerHTML = `Game Over! Your score is <b><u>${levels}</u></b><br>Press Any Key to Start Again`;
    document.querySelector("html").style.backgroundColor = "red";
    document.querySelector("body").style.backgroundColor = "red";
    document.querySelector("h1").style.backgroundColor = "red";
    document.querySelector("h2").style.backgroundColor = "red";
    document.querySelector("h3").style.backgroundColor = "red";
    document.querySelector("h4").style.backgroundColor = "red";
    document.querySelector(".mainC").style.backgroundColor = "red";
    document.querySelector(".first").style.backgroundColor = "red";
    document.querySelector(".second").style.backgroundColor = "red";
    setTimeout(() => {
      document.querySelector("html").style.backgroundColor = "beige";
      document.querySelector("body").style.backgroundColor = "beige";
      document.querySelector("h1").style.backgroundColor = "beige";
      document.querySelector("h2").style.backgroundColor = "beige";
      document.querySelector("h3").style.backgroundColor = "beige";
      document.querySelector("h4").style.backgroundColor = "beige";
      document.querySelector(".mainC").style.backgroundColor = "beige";
      document.querySelector(".first").style.backgroundColor = "beige";
      document.querySelector(".second").style.backgroundColor = "beige";
    }, 150);
    setTimeout(() => {
      goalS = [];
      userS = [];
      levels = 0;
    }, 300);
  }
}
function handleButtonPress(btn, userColor) {
  if (!started) return;
  userFlash(btn);
  userS.push(userColor);
  checkAns(userS.length - 1);
}

function btnPress() {
  let btn = this;
  let userColor = btn.getAttribute("id");
  handleButtonPress(btn, userColor);
}
function reset() {
  started = false;
  goalS = [];
  userS = [];
  levels = 0;
  h2.innerText = "Press Any Key to start";
  h3.innerText = `Highest Score: ${highestScore}`;
}

for (const btn of allBtns) {
  btn.addEventListener("click", btnPress);
}
