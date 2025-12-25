let currentPage = 1;

/* Sounds */
const clickS = document.getElementById("clickSound");
const correctS = document.getElementById("correctSound");
const wrongS = document.getElementById("wrongSound");
const finalS = document.getElementById("finalSound");

function clickSound() {
  clickS.play().catch(() => {});
}

/* Page change */
function nextPage() {
  document.getElementById(`page${currentPage}`).classList.remove("active");
  currentPage++;
  document.getElementById(`page${currentPage}`).classList.add("active");

  if (currentPage === 3) {
    finalS.play().catch(() => {});
  }
}

/* Game logic */
let correct = Math.floor(Math.random() * 6);
let finished = false;

function check(box) {
  if (finished) return;

  const boxes = document.querySelectorAll(".box");
  const index = [...boxes].indexOf(box);

  if (index === correct) {
    box.innerHTML = "❤️";
    correctS.play().catch(() => {});
    document.getElementById("result").innerText = "Correct! 🎉";
    finished = true;
    setTimeout(() => nextPage(), 1200);
  } else {
    box.innerHTML = "❌";
    wrongS.play().catch(() => {});
    box.style.pointerEvents = "none";
  }
}