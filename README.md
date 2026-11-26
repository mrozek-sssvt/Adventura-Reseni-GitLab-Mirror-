# Adventure – starter kit

A text adventure game in the browser. The page has a console window and a Czech (QWERTZ) on-screen keyboard. You can also type on your real keyboard.

## How to start the game

The browser does not load JavaScript modules from a file on your disk (`file://...`). You need a small local web server. Use one of these:

- **VS Code:** install the "Live Server" extension. Right-click `index.html` and choose "Open with Live Server".
- **Node.js:** run `npx serve` in this folder. Then open the address that it shows.
- **Python:** run `python3 -m http.server` in this folder. Then open http://localhost:8000.

## Files

```
index.html            The page: the stage panel and an empty #console element
style.css             The styles for the page and the stage panel
app.mjs               YOUR GAME – you write your code here
assets/
  rooms/              Pictures of the rooms (SVG)
  icons/              Small icons
lib/console/
  console.mjs         The console library (print, clear, onInput, ...)
  keyboard.mjs        The on-screen keyboard and the real keyboard
  layout-cz.mjs       The Czech keyboard layout, written as data
  console.css         The styles for the console and the keyboard (colors are here)
```

## The console functions

Import them at the top of `app.mjs`:

```js
import { startConsole, print, clear, onInput } from "./lib/console/console.mjs";
```

| Function | What it does |
|---|---|
| `startConsole("#console")` | Draws the console and the keyboard into the element. Call it first. |
| `print(text)` | Writes one line to the console. `print("")` writes an empty line. |
| `clear()` | Removes all lines from the console. |
| `onInput(callback)` | Runs `callback(text)` each time the player presses Enter. |

Example:

```js
function handleCommand(text) {
    print(`You typed: ${text}`);
}

onInput(handleCommand);
```

## Later: the stage panel

The panel on the left side of the page is yours. The console library does not change it. When you learn `document.querySelector()`, you can change these elements from `app.mjs`:

| Selector | Element |
|---|---|
| `#room-map` | The map of the current room (`<div>`) |
| `#health` | The health of the player (`<p>`) |
| `#inventory` | The list of items (`<ul>`) |

Each element shows a grey placeholder text at the start. Replace it with your own content.

Example:

```js
document.querySelector("#health").textContent = "♥ ♥ ♥";
document.querySelector("#room-map").innerHTML = `<img src="assets/rooms/hall.svg" alt="Great Hall">`;
```

## Change the look

All colors and fonts are CSS variables at the top of `lib/console/console.css` (in `:root`). Change a value there, and the whole page changes.
