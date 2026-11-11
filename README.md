# PROONS — Collections

React + Vite, GSAP Draggable + InertiaPlugin. Local only.

## Run

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173/ (or the URL Vite prints).

```sh
npm run build
npm run preview
```

Restart Vite after adding assets if the external drive's filesystem watcher does not notice them.

## Content

Edit `collections` in `src/materials.js`. Three colors each have three poses. `description` and `metadata` belong to the color, so every pose opens the same title and description. Descriptions are currently empty because official product copy has not been supplied. File paths and display names are independent.

Images are the nine original PNGs in `public/products/models/`. Original swatches are retained but unused. `._*` files are macOS metadata and are not used. The logo is `public/assets/PROONS-LOGO.png`; its transparent padding is framed in `.brand` CSS without changing the logo's proportions.

## Gallery

Finite board: 35 repeated photos, freely scattered with varied sizes and spacing. Positions are stable and configured in `src/modelLayout.js`. Nine original pose buttons enter the keyboard tab order; visual repetitions do not. Drag in both directions with momentum; use +/−, mouse wheel, trackpad, or two-finger pinch to zoom. Zoom out uses a cover limit: the board always fills both viewport axes without outer side gutters; some photos remain beyond the viewport and can be reached by dragging. Zoom in fits one model in the viewport. Pan is bounded to the board. Products clears search and resets the view.

Search by color or collection name. Detail supports Escape, backdrop, close button, focus trap, and focus restoration without resetting the gallery. Our Story / Media show Coming soon. Reduced motion disables inertia and transitions.

Components: Header, Gallery, Swatch (model photo), DetailPanel. Animation uses CSS transforms via GSAP without React rendering each frame.

## Brand styling

`notes/PROONS Brand Guidelines.pdf` (pages 2–5) defines Barrio Regular for primary headings, Euclid Circular A Light for secondary typography, and the Euclid family for body copy. `src/brand.css` loads supplied fonts from the actual `public/assets/FONT/` directory and defines the official red `#a71e22`, white `#ffffff`, cream `#fff5d5`, and black `#000000`. Barrio appears in the Collections and dialog headings; Euclid is used for navigation and UI. Barriecito is supplied but not used because it is not the specified primary font. Logo artwork remains unchanged.
