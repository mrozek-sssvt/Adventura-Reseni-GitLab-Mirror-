// console.mjs
// ------------------------------------------------------------
// The console library. It draws a console window with a keyboard
// under it, and it gives you 4 functions:
//
//   startConsole(selector) - draw the console into an element
//   print(text)            - write one line to the console
//   clear()                - remove all lines from the console
//   onInput(callback)      - run "callback" each time the user presses Enter
//
// The styles for the console are in console.css.
// ------------------------------------------------------------

import { createKeyboard } from "./keyboard.mjs";

// The HTML elements that we need again and again.
// They stay null until startConsole() creates them.
let outputElement = null;
let inputTextElement = null;

// The text that the user typed, but did not send yet.
let typedText = "";

// All functions that want to know about the user's input.
const inputListeners = [];


// ------------------------------------------------------------
// PUBLIC FUNCTIONS
// ------------------------------------------------------------

// Draw the console and the keyboard inside the element that matches "selector".
// Example: startConsole("#console");
export function startConsole(selector) {
    const root = document.querySelector(selector);

    if (root === null) {
        console.error(`startConsole(): no element matches "${selector}". Check index.html.`);
        return;
    }

    root.classList.add("console-root");

    // The HTML of the console. The keyboard goes into the empty <div class="keyboard">.
    root.innerHTML = `
        <div class="console-window">
            <div class="console-output" aria-live="polite"></div>
            <div class="console-input-line">
                <span class="console-prompt">&gt;</span>
                <span class="console-input-text"></span><span class="console-cursor"></span>
            </div>
        </div>
        <div class="keyboard"></div>
    `;

    // Find the elements that we just created.
    outputElement = root.querySelector(".console-output");
    inputTextElement = root.querySelector(".console-input-text");
    const keyboardElement = root.querySelector(".keyboard");

    // Build the keyboard. It calls handleKey() each time the user types.
    createKeyboard(keyboardElement, handleKey);
}

// Write one line of text to the console.
// Example: print("Hello, traveller!");
// Tip: print("") writes an empty line.
export function print(text) {
    addLine(text, "console-line");
}

// Remove all lines from the console.
export function clear() {
    if (outputElement === null) {
        console.error("clear(): call startConsole() first.");
        return;
    }

    outputElement.innerHTML = "";
}

// Tell the console which function to run when the user presses Enter.
// The function gets the typed text as its only parameter.
//
// Example:
//   function handleCommand(text) {
//       print(`You typed: ${text}`);
//   }
//   onInput(handleCommand);
export function onInput(callback) {
    inputListeners.push(callback);
}


// ------------------------------------------------------------
// PRIVATE FUNCTIONS (only this file uses them)
// ------------------------------------------------------------

// The keyboard calls this function for every key.
function handleKey(key) {
    if (key === "Enter") {
        sendInput();
    } else if (key === "Backspace") {
        // Remove the last character.
        typedText = typedText.slice(0, -1);
        showTypedText();
    } else {
        // Add the new character to the end.
        typedText = typedText + key;
        showTypedText();
    }
}

// Show the typed text in the input line.
function showTypedText() {
    inputTextElement.textContent = typedText;
}

// The user pressed Enter: send the text to every listener.
function sendInput() {
    const text = typedText;

    // Empty the input line for the next command.
    typedText = "";
    showTypedText();

    // Show what the user typed, so it stays in the console history.
    addLine(`> ${text}`, "console-echo");

    // Call every function that was given to onInput().
    for (let i = 0; i < inputListeners.length; i++) {
        const listener = inputListeners[i];
        listener(text);
    }
}

// Add one line (a <p> element) to the console output.
function addLine(text, className) {
    if (outputElement === null) {
        console.error("print(): call startConsole() first.");
        return;
    }

    const line = document.createElement("p");
    line.classList.add(className);

    // textContent shows the text as it is. HTML tags in it are not run.
    // String() makes text from numbers, true/false and other values.
    line.textContent = String(text);

    outputElement.appendChild(line);

    // Scroll down, so the newest line is always visible.
    outputElement.scrollTop = outputElement.scrollHeight;
}
