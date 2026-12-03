# LIVING TOMORROW

An interactive exhibition of future residences. Explore six concept houses, enter their rooms,
change materials and light, save your compositions and request a private viewing.

Runs locally at **http://localhost:3000**

---

## 1. Install Node.js (one time)

Download the **LTS** version from https://nodejs.org and install it (keep the default options).
Check it worked by opening a terminal and typing:

```
node -v
npm -v
```

Both should print a version number (Node 18 or newer).

> Windows: open **Command Prompt** or **PowerShell**. Mac: open **Terminal**.

## 2. Unzip the project

Unzip `living-tomorrow.zip` somewhere easy, for example your Desktop.
You should have a folder called `living-tomorrow` with `package.json` inside it.

## 3. Start the website

### Easiest way
- **Windows:** double-click `start-windows.bat`
- **Mac / Linux:** run `./start-mac-linux.sh` in Terminal

It installs everything on the first run, then opens **http://localhost:3000** in your browser.

### Manual way (any system)

```
cd path/to/living-tomorrow
npm install
npm run dev
```

Then open **http://localhost:3000**.
`npm install` is only needed the first time.

To stop the server, press **Ctrl + C** in the terminal.

---

## Other commands

| Command           | What it does                                                        |
|-------------------|---------------------------------------------------------------------|
| `npm run dev`     | Development server with live reload on http://localhost:3000        |
| `npm run build`   | Builds an optimised production version into `dist/`                 |
| `npm run preview` | Serves the production build on http://localhost:3000                |
| `npm start`       | Serves `dist/` with plain Node, no packages needed (see below)      |

### No-install option
The zip already contains a built copy in `dist/`. If `npm install` fails (for example on a
locked-down network), you can still run the site with Node alone:

```
cd path/to/living-tomorrow
node server.js
```

and open **http://localhost:3000**.

---

## Troubleshooting

- **"node is not recognized" / "command not found"** — Node.js isn't installed, or the terminal was
  opened before installing it. Install Node.js, close the terminal, open a new one.
- **Port 3000 is already in use** — `npm run dev` automatically picks the next free port
  (3001, 3002…) and prints it. For the Node server: `PORT=4000 node server.js`
  (Windows Command Prompt: `set PORT=4000 && node server.js`).
- **Page is blank** — make sure you opened the `http://localhost:…` address, not the
  `index.html` file directly.
- **`npm install` errors on a company network** — use the No-install option above.

---

## Project structure

```
living-tomorrow/
├─ index.html            Page shell
├─ package.json          Dependencies and scripts
├─ vite.config.js        Dev server config (port 3000)
├─ server.js             Zero-dependency server for dist/
├─ start-windows.bat     Double-click starter for Windows
├─ start-mac-linux.sh    Starter for Mac / Linux
├─ public/favicon.svg
├─ dist/                 Prebuilt production site
└─ src/
   ├─ main.js            Entry point (fonts, styles, mount; accent colour lives here)
   ├─ template.html      All page markup and sections
   ├─ styles.css         Global styles and animations
   ├─ app.js             State and interactions (rooms, materials, light, saving, form)
   ├─ scene.js           Materials, light scenes, rooms, residences, 3D geometry
   └─ runtime.js         Tiny rendering engine (templates, loops, events, DOM patching)
```

## Customising
- **Accent colour:** edit `accent` in `src/main.js`.
- **Materials, lights, rooms, residences:** edit the lists in `src/scene.js`.
- **Text and layout:** edit `src/template.html`.

Fonts (Syne, Inter Tight, IBM Plex Mono) are bundled locally through npm, so the site needs
no internet connection once dependencies are installed. All residences are concept studies.
