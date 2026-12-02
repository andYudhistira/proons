import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { routePaths, normalizePath } from './routes';
import { setPageHead } from './seo';

export function renderDocument(template, path) {
  const html = renderToString(<App initialPath={path}/>);
  return {
    html: setPageHead(template, path).replace('<!--app-html-->', html),
    status: routePaths.includes(normalizePath(path)) ? 200 : 404,
  };
}
