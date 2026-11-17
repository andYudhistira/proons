import { defineConfig } from 'vite';
import imageOptimizer from './scripts/image-optimizer.mjs';

export default defineConfig({ plugins: [imageOptimizer()] });
