// layout-cz.mjs
// ------------------------------------------------------------
// The Czech QWERTZ keyboard layout, written as data.
//
// The layout is an array of rows. Each row is an array of keys.
//
// A normal key is an object with:
//   code   - the name of the physical key in the browser (event.code)
//   normal - the character without Shift
//   shift  - the character with Shift
//
// A special key has an "action" instead of characters:
//   action - "Backspace", "Enter", "Shift", "Space" or "Spacer"
//   label  - the text on the key
//   width  - how wide the key is (a normal key is 1)
//
// "Spacer" is an empty place. It only makes the rows line up.
//
// Every row is 15 units wide, so the rows have the same length.
// ------------------------------------------------------------

export const CZ_LAYOUT = [
    // Row 1: the number row (Czech letters, Shift gives the numbers)
    [
        { code: "Backquote", normal: ";", shift: "°" },
        { code: "Digit1", normal: "+", shift: "1" },
        { code: "Digit2", normal: "ě", shift: "2" },
        { code: "Digit3", normal: "š", shift: "3" },
        { code: "Digit4", normal: "č", shift: "4" },
        { code: "Digit5", normal: "ř", shift: "5" },
        { code: "Digit6", normal: "ž", shift: "6" },
        { code: "Digit7", normal: "ý", shift: "7" },
        { code: "Digit8", normal: "á", shift: "8" },
        { code: "Digit9", normal: "í", shift: "9" },
        { code: "Digit0", normal: "é", shift: "0" },
        { code: "Minus", normal: "=", shift: "%" },
        { code: "Equal", normal: "´", shift: "ˇ" },
        { code: "Backspace", action: "Backspace", label: "⌫", width: 2 }
    ],

    // Row 2: Q W E R T Z ...
    [
        { action: "Spacer", width: 1.5 },
        { code: "KeyQ", normal: "q", shift: "Q" },
        { code: "KeyW", normal: "w", shift: "W" },
        { code: "KeyE", normal: "e", shift: "E" },
        { code: "KeyR", normal: "r", shift: "R" },
        { code: "KeyT", normal: "t", shift: "T" },
        { code: "KeyY", normal: "z", shift: "Z" },
        { code: "KeyU", normal: "u", shift: "U" },
        { code: "KeyI", normal: "i", shift: "I" },
        { code: "KeyO", normal: "o", shift: "O" },
        { code: "KeyP", normal: "p", shift: "P" },
        { code: "BracketLeft", normal: "ú", shift: "/" },
        { code: "BracketRight", normal: ")", shift: "(" },
        { action: "Spacer", width: 1.5 }
    ],

    // Row 3: A S D F G H ...
    [
        { action: "Spacer", width: 1 },
        { code: "KeyA", normal: "a", shift: "A" },
        { code: "KeyS", normal: "s", shift: "S" },
        { code: "KeyD", normal: "d", shift: "D" },
        { code: "KeyF", normal: "f", shift: "F" },
        { code: "KeyG", normal: "g", shift: "G" },
        { code: "KeyH", normal: "h", shift: "H" },
        { code: "KeyJ", normal: "j", shift: "J" },
        { code: "KeyK", normal: "k", shift: "K" },
        { code: "KeyL", normal: "l", shift: "L" },
        { code: "Semicolon", normal: "ů", shift: "\"" },
        { code: "Quote", normal: "§", shift: "!" },
        { code: "Backslash", normal: "¨", shift: "'" },
        { code: "Enter", action: "Enter", label: "Enter", width: 2 }
    ],

    // Row 4: Y X C V B N M ...
    [
        { code: "ShiftLeft", action: "Shift", label: "Shift", width: 2.5 },
        { code: "KeyZ", normal: "y", shift: "Y" },
        { code: "KeyX", normal: "x", shift: "X" },
        { code: "KeyC", normal: "c", shift: "C" },
        { code: "KeyV", normal: "v", shift: "V" },
        { code: "KeyB", normal: "b", shift: "B" },
        { code: "KeyN", normal: "n", shift: "N" },
        { code: "KeyM", normal: "m", shift: "M" },
        { code: "Comma", normal: ",", shift: "?" },
        { code: "Period", normal: ".", shift: ":" },
        { code: "Slash", normal: "-", shift: "_" },
        { code: "ShiftRight", action: "Shift", label: "Shift", width: 2.5 }
    ],

    // Row 5: the space bar
    [
        { action: "Spacer", width: 4 },
        { code: "Space", action: "Space", label: "", width: 7 },
        { action: "Spacer", width: 4 }
    ]
];
