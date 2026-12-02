import { readFile } from 'node:fs/promises';

// Inline the actual drawing and its CSS: the first paint needs no app/image request.
export default function loadingScreen() {
  return {
    name: 'proons-initial-loading-screen',
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const [styles, mark] = await Promise.all([
          readFile(new URL('../src/loading.css', import.meta.url), 'utf8'),
          readFile(new URL('../src/assets/loading-mark.svg', import.meta.url), 'utf8'),
        ]);
        return html.replace('<!--proons-loader-head-->', `<style id="loading-styles">${styles}</style>
<script>document.documentElement.dataset.intro = 'loading';if ('scrollRestoration' in history) history.scrollRestoration = 'manual';if(location.hash.startsWith('#/')){const target=new URL(location.hash.slice(1),location.origin);if(target.origin===location.origin){if(!target.search)target.search=location.search;location.replace(target.pathname+target.search+target.hash);}}</script>`)
          .replace('<!--proons-loader-mark-->', mark);
      },
    },
  };
}
