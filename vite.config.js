import { defineConfig } from 'vite';
import imageOptimizer from './scripts/image-optimizer.mjs';
import loadingScreen from './scripts/loading-screen.mjs';
import seoPages from './scripts/seo-pages.mjs';

export default defineConfig({
  appType: 'mpa',
  plugins: [imageOptimizer(), loadingScreen(), seoPages()],
  ssr: { noExternal: ['gsap'] },
});
