const lastEventEl = document.getElementById("lastEvent");
const eventsList = document.getElementById("eventsList");
const clearBtn = document.getElementById("clearBtn");
const demoInput = document.getElementById("demoInput");

const MAX_EVENTS = 25;

// Map of simple categories (checkbox names) to actual DOM event types
const CATEGORY_MAP = {
  click: ["click", "dblclick"],
  mousemove: ["mousemove"],
  contextmenu: ["contextmenu"],
  keydown: ["keydown", "keyup", "keypress"],
  touch: ["touchstart", "touchmove", "touchend"],
  resize: ["resize", "scroll"],
  focus: ["focus", "blur", "input"],
};

// enabled set is populated from the form checkboxes
const enabled = new Set(Object.keys(CATEGORY_MAP));

function isEnabledForEvent(domEventName) {
  for (const [cat, evs] of Object.entries(CATEGORY_MAP)) {
    if (evs.includes(domEventName) && enabled.has(cat)) return true;
  }
  return false;
}

function pushEvent(name, info = "") {
  const time = new Date().toLocaleTimeString();
  const text = `${time} — ${name}${info ? ": " + info : ""}`;
  lastEventEl.textContent = text;

  const li = document.createElement("li");
  li.textContent = text;
  eventsList.insertBefore(li, eventsList.firstChild);

  // keep list bounded
  while (eventsList.children.length > MAX_EVENTS) eventsList.lastChild.remove();
}

function add(target, events, handler) {
  const list = events.split(" ");
  for (const e of list) {
    target.addEventListener(e, handler, { passive: true });
  }
}

add(globalThis, "resize scroll", (e) => {
  if (!isEnabledForEvent(e.type)) return;
  pushEvent(e.type);
});
add(document, "click dblclick mousemove contextmenu", (e) => {
  const info = `x=${e.clientX},y=${e.clientY}`;
  if (isEnabledForEvent(e.type)) pushEvent(e.type, info);
});

add(document, "keydown keyup keypress", (e) => {
  if (isEnabledForEvent(e.type)) pushEvent(e.type, `key=${e.key}`);
});

add(document, "touchstart touchmove touchend", (e) => {
  if (isEnabledForEvent(e.type))
    pushEvent(e.type, `touches=${e.touches?.length || 0}`);
});

add(demoInput, "focus blur input", (e) => {
  if (isEnabledForEvent(e.type))
    pushEvent(e.type, `value="${demoInput.value}"`);
});

clearBtn.addEventListener("click", () => {
  eventsList.innerHTML = "";
  lastEventEl.textContent = "(no events yet)";
});

// Start-up note
pushEvent("ready", "page loaded");

// --- events form wiring ---
const eventsForm = document.getElementById("eventsForm");
if (eventsForm) {
  // initialize enabled from checkboxes
  for (const el of eventsForm.elements) {
    if (el.type === "checkbox" && el.name) {
      if (el.checked) enabled.add(el.name);
      else enabled.delete(el.name);
      el.addEventListener("change", () => {
        if (el.checked) enabled.add(el.name);
        else enabled.delete(el.name);
      });
    }
  }
}

function someFunctionDefinedInMyJS(event) {
  console.log("Button clicked!", event);
  pushEvent("My Example Button clicked");
}

const myButton = document.getElementById("myExampleButton");
myButton.addEventListener("click", someFunctionDefinedInMyJS);