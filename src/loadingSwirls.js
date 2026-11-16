import guideSvg from '../public/assets/Group 3.svg?raw';
import { connectLoadingStroke } from './loadingStroke';

const guides = [...guideSvg.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(match => match[1]);
const [x, y, width, height] = guideSvg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
export const loadingViewBox = [x - 18, y - 15, width + 36, height + 30].join(' ');

// Group 3 is the drawing and the final mark. Curves are softened before paint.
export const loadingSwirls = guides.map((guide, index) => ({
  id: index === 0 ? 'left' : 'right',
  width: 8,
  ...connectLoadingStroke(guide, { allowRetracing: true }),
}));
