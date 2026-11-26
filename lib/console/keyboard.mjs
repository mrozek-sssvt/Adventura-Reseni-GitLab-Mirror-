// keyboard.mjs
// ------------------------------------------------------------
// This file draws the on-screen keyboard and listens to the real keyboard.
//
// It knows nothing about the console. It only calls one function,
// "sendKey", each time the user types something. The value is:
//   "Enter"     - the user pressed Enter
//   "Backspace" - the user pressed Backspace
//   other text  - one character to add, for example "a", "ř" or " "
// ------------------------------------------------------------

import { CZ_LAYOUT } from "./layout-cz.mjs";

// The element that holds the whole keyboard.
let keyboardElement = null;

// The function that gets every typed key (console.mjs gives it to us).
let sendKey = null;

// Is the on-screen Shift key turned on?
let shiftIsOn = false;

// We remember the character keys and the Shift keys,
// because we change how they look when Shift changes.
const characterKeys = [];
const shiftButtons = [];


// ------------------------------------------------------------
// PUBLIC: build the keyboard
// ------------------------------------------------------------

// container - the HTML element to draw the keyboard into
// onKey     - the function to call each time the user types
export function createKeyboard(container, onKey) {
    keyboardElement = container;
    sendKey = onKey;

    // Go through every row of the layout...
    for (let rowIndex = 0; rowIndex < CZ_LAYOUT.length; rowIndex++) {
        const rowData = CZ_LAYOUT[rowIndex];

        const rowElement = document.createElement("div");
        rowElement.classList.add("keyboard-row");

        // ...and through every key in that row.
        for (let keyIndex = 0; keyIndex < rowData.length; keyIndex++) {
            const keyData = rowData[keyIndex];
            const keyElement = createKey(keyData);
            rowElement.appendChild(keyElement);
        }

        keyboardElement.appendChild(rowElement);
    }

    // Listen to the real (physical) keyboard.
    document.addEventListener("keydown", handlePhysicalKeyDown);
    document.addEventListener("keyup", handlePhysicalKeyUp);

    // When the browser window loses focus, we never get the "keyup" event.
    // So we release all highlighted keys here.
    window.addEventListener("blur", releaseAllKeys);
}


// ------------------------------------------------------------
// Drawing one key
// ------------------------------------------------------------

function createKey(keyData) {
    // A spacer is only an empty place, not a real key.
    if (keyData.action === "Spacer") {
        const spacer = document.createElement("div");
        spacer.classList.add("key-spacer");
        spacer.style.flexGrow = keyData.width;
        return spacer;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("key");

    // We save the physical key name on the button, for example data-code="KeyA".
    // Later we can find the button when the user presses the real key.
    button.dataset.code = keyData.code;

    // A key is 1 unit wide, if the layout does not say something else.
    let width = 1;
    if (keyData.width !== undefined) {
        width = keyData.width;
    }
    button.style.flexGrow = width;

    if (keyData.action !== undefined) {
        // A special key (Enter, Shift, ...)
        button.classList.add("key-special");
        button.textContent = keyData.label;

        if (keyData.action === "Shift") {
            shiftButtons.push(button);
        }
    } else {
        // A normal character key
        button.textContent = keyData.normal;
        characterKeys.push({ button: button, data: keyData });
    }

    // Do not let the button take the focus when the user clicks it.
    // If the button had the focus, the real Enter key would "click" it too.
    button.addEventListener("mousedown", function (event) {
        event.preventDefault();
    });

    button.addEventListener("click", function () {
        pressScreenKey(keyData);
    });

    return button;
}


// ------------------------------------------------------------
// The on-screen keyboard (mouse or touch)
// ------------------------------------------------------------

function pressScreenKey(keyData) {
    if (keyData.action === "Shift") {
        // Turn Shift on or off.
        setShift(!shiftIsOn);
    } else if (keyData.action === "Enter") {
        sendKey("Enter");
    } else if (keyData.action === "Backspace") {
        sendKey("Backspace");
    } else if (keyData.action === "Space") {
        sendKey(" ");
    } else if (shiftIsOn) {
        // On-screen Shift works for one key only, then it turns off.
        sendKey(keyData.shift);
        setShift(false);
    } else {
        sendKey(keyData.normal);
    }
}

function setShift(isOn) {
    shiftIsOn = isOn;

    // Show that Shift is on (the CSS class makes the key gold).
    for (let i = 0; i < shiftButtons.length; i++) {
        if (shiftIsOn) {
            shiftButtons[i].classList.add("key-active");
        } else {
            shiftButtons[i].classList.remove("key-active");
        }
    }

    showShiftLabels(shiftIsOn);
}

// Show the Shift characters on the keys (true) or the normal ones (false).
function showShiftLabels(useShift) {
    for (let i = 0; i < characterKeys.length; i++) {
        const key = characterKeys[i];

        if (useShift) {
            key.button.textContent = key.data.shift;
        } else {
            key.button.textContent = key.data.normal;
        }
    }
}


// ------------------------------------------------------------
// The real (physical) keyboard
// ------------------------------------------------------------

function handlePhysicalKeyDown(event) {
    // If the user types into a real <input> or <textarea> on the page,
    // that text is not for our console.
    const tagName = event.target.tagName;
    if (tagName === "INPUT" || tagName === "TEXTAREA") {
        return;
    }

    // Let the browser shortcuts work as usual (Ctrl+R, Ctrl+C, ...).
    // Note: on Windows, AltGr is the same as Ctrl+Alt, so we let that through.
    if (event.ctrlKey && !event.altKey) {
        return;
    }
    if (event.metaKey) {
        return;
    }

    highlightKey(event.code, true);

    if (event.key === "Shift") {
        showShiftLabels(true);
    } else if (event.key === "Enter") {
        event.preventDefault();
        sendKey("Enter");
    } else if (event.key === "Backspace") {
        // preventDefault() stops the browser from going to the previous page.
        event.preventDefault();
        sendKey("Backspace");
    } else if (event.key.length === 1) {
        // One character, for example "a", "ř", "?" or " ".
        // preventDefault() stops the page from scrolling on Space.
        event.preventDefault();
        sendKey(event.key);
    }

    // All other keys (arrows, F1, Tab, "Dead" keys like ´ or ˇ, ...) do nothing.
    // The operating system joins dead keys with the next letter for us,
    // so ´ and then e gives us "é" in one keydown event.
}

function handlePhysicalKeyUp(event) {
    highlightKey(event.code, false);

    if (event.key === "Shift") {
        showShiftLabels(shiftIsOn);
    }
}

// Find the on-screen key for a physical key and make it look pressed.
function highlightKey(code, isPressed) {
    const button = keyboardElement.querySelector(`[data-code="${code}"]`);

    // Some keys (F1, arrows, ...) are not on our keyboard.
    if (button === null) {
        return;
    }

    if (isPressed) {
        button.classList.add("key-pressed");
    } else {
        button.classList.remove("key-pressed");
    }
}

function releaseAllKeys() {
    const pressedKeys = keyboardElement.querySelectorAll(".key-pressed");

    for (let i = 0; i < pressedKeys.length; i++) {
        pressedKeys[i].classList.remove("key-pressed");
    }

    showShiftLabels(shiftIsOn);
}
