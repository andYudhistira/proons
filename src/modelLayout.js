export const BOARD_W = 1960;
export const BOARD_H = 1850;

// Seeded placement stays put when a detail panel closes or React renders.
// Pack differently sized portraits freely across the board, with breathing room.
let seed = 7319;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
export const modelLayout = [];
for (let i = 0; i < 35; i++) {
  const width = 175 + random() * 55;
  const height = width * 1.5;
  let best, bestDistance = -Infinity;
  for (let attempt = 0; attempt < 1600; attempt++) {
    const candidate = { x: 25 + random() * (BOARD_W - width - 50), y: 25 + random() * (BOARD_H - height - 50), width, height };
    const distance = modelLayout.reduce((nearest, other) => {
      const dx = Math.abs(candidate.x + width / 2 - other.x - other.width / 2) - (width + other.width) / 2;
      const dy = Math.abs(candidate.y + height / 2 - other.y - other.height / 2) - (height + other.height) / 2;
      return Math.min(nearest, Math.max(dx, dy));
    }, Infinity);
    if (distance > bestDistance) { best = candidate; bestDistance = distance; }
    if (distance > 32) break;
  }
  modelLayout.push(best);
}
