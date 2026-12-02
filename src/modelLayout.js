export const BOARD_W = 1960;
export const BOARD_H = 1850;

function createLayout() {
  // Stable randomness keeps the board still when previews close or search changes.
  let seed = 7319;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const columns = [6, 7, 5, 6, 6, 5, 7, 6];
  const photos = [];
  // Unequal column counts break up rows while covering the whole canvas evenly.
  columns.forEach((count, column) => {
    for (let row = 0; row < count; row++) {
      const width = (count === 7 ? 148 : count === 5 ? 183 : 168) + random() * 25;
      photos.push({
        x: (column + .5) * BOARD_W / columns.length + (random() - .5) * 140,
        y: (row + .5) * BOARD_H / count + (random() - .5) * 120,
        width, height: width * 1.5,
      });
    }
  });
  const keepInside = () => photos.forEach(photo => {
    photo.x = Math.max(photo.width / 2 + 12, Math.min(BOARD_W - photo.width / 2 - 12, photo.x));
    photo.y = Math.max(photo.height / 2 + 12, Math.min(BOARD_H - photo.height / 2 - 12, photo.y));
  });
  keepInside();
  // Separate neighbouring frames instead of leaving holes to avoid collisions.
  for (let pass = 0; pass < 500; pass++) {
    let overlap = 0;
    for (let i = 0; i < photos.length; i++) for (let j = i + 1; j < photos.length; j++) {
      const a = photos[i], b = photos[j];
      const dx = (a.width + b.width) / 2 + 18 - Math.abs(a.x - b.x);
      const dy = (a.height + b.height) / 2 + 18 - Math.abs(a.y - b.y);
      if (dx <= 0 || dy <= 0) continue;
      overlap = Math.max(overlap, Math.min(dx, dy));
      if (dx < dy) {
        const shift = dx * .51 * (a.x < b.x ? -1 : 1);
        a.x += shift; b.x -= shift;
      } else {
        const shift = dy * .51 * (a.y < b.y ? -1 : 1);
        a.y += shift; b.y -= shift;
      }
    }
    keepInside();
    if (overlap < .05) break;
  }
  // Distribute poses and colors across the board instead of filling one side first.
  for (let i = photos.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [photos[i], photos[j]] = [photos[j], photos[i]];
  }
  return photos.map(photo => ({ ...photo, x: photo.x - photo.width / 2, y: photo.y - photo.height / 2 }));
}

export const modelLayout = createLayout();
export const MODEL_COUNT = modelLayout.length;
