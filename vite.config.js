import { defineConfig } from 'vite';
import imageOptimizer from './scripts/image-optimizer.mjs';
import loadingScreen from './scripts/loading-screen.mjs';

export default defineConfig({ plugins: [imageOptimizer(), loadingScreen()] });
