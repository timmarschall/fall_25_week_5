const increaseButton = document.getElementById("increaseButton");
const decreaseButton = document.getElementById("decreaseButton");
const resetButton = document.getElementById("resetButton");

const output = document.getElementById("output");

let count = 0;

function increaseCount() {
  count = count + 1;
  updateOutput();
}

function decreaseCount() {
  // Decrease the count by 1, except if count is 0, then stay at 0
  const isLargerThan0 = count > 0;
  if (isLargerThan0) {
    count = count - 1;
  }
  updateOutput();
}

function resetCount() {
  count = 0;
  updateOutput();
}

function updateOutput() {
  // Updates the output element with the latest count
  output.textContent = count;
}

increaseButton.addEventListener("click", increaseCount);
decreaseButton.addEventListener("click", decreaseCount);
resetButton.addEventListener("click", resetCount);

// On + increase on - decrease
function handleKeydown(event) {
  console.log(event.key);
  if (event.key === "-") {
    // If - pressed, decrease
    decreaseCount();
  } else if (event.key === "+") {
    // if + pressed, increase
    increaseCount();
  }
  // Otherwise nothing happens
}

document.addEventListener("keydown", handleKeydown);
