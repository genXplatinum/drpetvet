import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pages, pageUrl, origin } from '../src/data/routes.js';

const routePaths = Object.keys(pages).map(path => new URL(pageUrl(path)).pathname);
const documents = new Map(routePaths.map(path => [path, readFileSync(join('dist', path.slice(1), 'index.html'), 'utf8')]));
documents.set('/404.html', readFileSync('dist/404.html', 'utf8'));
const links = html => [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/gi)].map(match => match[1]);

test('every prerendered internal destination is canonical and every fragment exists', () => {
  for (const [source, html] of documents) {
    for (const href of links(html)) {
      const url = new URL(href, origin + source);
      if (url.origin !== origin) continue;
      assert.ok(documents.has(url.pathname), `${source} links to non-canonical or missing ${href}`);
      if (url.hash) {
        const fragment = decodeURIComponent(url.hash.slice(1));
        assert.ok(documents.get(url.pathname).includes(`id="${fragment}"`), `${source} has missing fragment destination ${href}`);
      }
    }
  }
});

test('prerendered canonical pages have exactly one correctly active navigation item', () => {
  for (const path of routePaths) {
    const html = documents.get(path);
    assert.ok(html.includes(`<link rel="canonical" href="${origin}${path}"`), path);
    const nav = html.match(/<nav[^>]*id="main-nav"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav, `Missing main navigation on ${path}`);
    const active = [...nav.matchAll(/<a\b[^>]*\baria-current="page"[^>]*>/gi)];
    assert.equal(active.length, 1, `Expected one active main nav item on ${path}`);
    assert.ok(active[0][0].includes(`href="${path}"`), `Wrong active main nav item on ${path}`);
  }
});
