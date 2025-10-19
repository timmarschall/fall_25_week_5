const exampleButton = document.getElementById("exampleButton");
const output = document.getElementById("output");

let count = 0;

function handleClick(event) {
  console.log("Button clicked!", event);
  count += 1;
  output.textContent = `Button was clicked ${count} time(s)!`;
}

exampleButton.addEventListener("click", handleClick);
