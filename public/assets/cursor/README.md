# Custom PROONS cursor

Place the approved cursor artwork here as `cursor.png`.

- Use a transparent PNG, ideally 32 × 32 px.
- The original arrow remains 32 × 32 px. `cursor-small.svg` embeds it and displays it at 20 × 20 px, with click hotspot (3, 0) at the scaled tip.
- `src/cursor.css` enables this image for desktop mouse pointers and buttons/links. Draggable galleries retain grab/grabbing, and text inputs retain their text cursor. Touch devices keep native behavior.
- When replacing the artwork, regenerate the embedded image in `cursor-small.svg`. If the arrow tip moves, update the hotspot in `src/cursor.css`.

- `cursor-small-white.svg` uses the same arrow and hotspot, recolored white for the red footer.
