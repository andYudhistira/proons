# Custom PROONS cursor

Place the approved cursor artwork here as `cursor.png`.

- Use a transparent PNG, ideally 32 × 32 px.
- The supplied arrow is 32 × 32 px. Its click hotspot is at the arrow tip (5, 0).
- `src/cursor.css` enables this image for desktop mouse pointers and buttons/links. Draggable galleries retain grab/grabbing, and text inputs retain their text cursor. Touch devices keep native behavior.
- If replacement artwork puts the arrow tip somewhere else, update the hotspot in `src/cursor.css`.
