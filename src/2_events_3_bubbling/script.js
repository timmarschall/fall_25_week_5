const output = document.getElementById("output");

function log(msg) {
  console.log(msg);
}

// Attach listeners explicitly by id (no loops) so beginners can read each binding
const layer1 = document.getElementById("layer1");
const layer2 = document.getElementById("layer2");
const layer3 = document.getElementById("layer3");
const layer4 = document.getElementById("layer4");
const layer5 = document.getElementById("layer5");

if (layer1) {
  layer1.addEventListener("click", () => log("capture - layer1"), true);
  layer1.addEventListener("click", () => log("bubble  - layer1"));
}

if (layer2) {
  layer2.addEventListener("click", () => log("capture - layer2"), true);
  layer2.addEventListener("click", () => log("bubble  - layer2"));
}

if (layer3) {
  layer3.addEventListener("click", () => log("capture - layer3"), true);
  layer3.addEventListener("click", () => log("bubble  - layer3"));
}

if (layer4) {
  layer4.addEventListener("click", () => log("capture - layer4"), true);
  layer4.addEventListener("click", () => log("bubble  - layer4"));
}

if (layer5) {
  layer5.addEventListener("click", () => log("capture - layer5"), true);
  layer5.addEventListener("click", () => log("bubble  - layer5"));
}
