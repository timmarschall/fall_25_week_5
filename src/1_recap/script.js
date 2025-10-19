// Simple DOM examples for beginners
// The functions below are called immediately when the script loads
// Let's use the debugger to pause execution and inspect the DOM

// 1) Select an element by id and change its text
function changeMessageText(newText) {
  const msg = document.getElementById("message");
  console.log("Selecting with getElementById:", msg);
  if (msg) {
    msg.textContent = newText;
  }
}

// 2) Select an element with querySelector and change its style
function emphasizeTitle() {
  const title = document.querySelector("#main-title");
  console.log("Selecting with querySelector:", title);
  if (title) {
    title.style.color = "#1a73e8";
    title.style.textTransform = "uppercase";
    title.style.letterSpacing = "1px";
  }
}

// 3) Create a new list item and append it to an existing list
function addListItem() {
  const list = document.getElementById("demo-list");

  const li = document.createElement("li");
  li.textContent = "New item created with JavaScript";
  // also change a style on the new item
  li.style.background = "#f0f8ff";
  li.style.padding = "4px 6px";
  list.appendChild(li);
  console.log("Appended new li to demo-list");
}

// 4) A small helper function that updates an explainer paragraph
function updateExplainer() {
  const e = document.querySelector("#dom-explainer");
  if (e) {
    e.textContent += " (This sentence was added by a function.)";
  }
}

changeMessageText("New text set via parameter ✅");

emphasizeTitle();

addListItem();

updateExplainer();
