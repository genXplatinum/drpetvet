import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { pages, metadata, origin } from '../src/data/routes.js';

// Render the same copy and contact information for visitors and link crawlers.
const outDir = resolve('node_modules/.prerender');
await build({
  logLevel:'error', publicDir:false,
  build:{ssr:'scripts/render.jsx',outDir,emptyOutDir:true,copyPublicDir:false,
    rolldownOptions:{output:{entryFileNames:'render.mjs'}}},
});
const {render, structuredData} = await import(pathToFileURL(join(outDir,'render.mjs')).href);
const template = readFileSync('dist/index.html','utf8');
const root = '<div id="root"></div>';
const head = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
if (!template.includes(root) || !head.test(template)) throw Error('Missing page template');
const safe = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const entries = [];
for(const path of [...Object.keys(pages),'/404.html']) {
  const {title,url,meta} = metadata(path);
  const tags = Object.entries(meta).map(([key,value]) =>
    '<meta '+(key.startsWith('og:') ? 'property':'name')+'="'+key+'" content="'+safe(value)+'" />');
  const graph = JSON.stringify(structuredData(path)).replaceAll('<','\\u003c');
  const html = template.replace(head,()=>[
    '<title>'+safe(title)+'</title>', '<link rel="canonical" href="'+url+'" />', ...tags,
    '<script id="seo-structured-data" type="application/ld+json">'+graph+'</script>',
  ].join('\n    ')).replace(root,()=>'<div id="root">'+render(new URL(url).pathname)+'</div>');
  if(!pages[path]) {
    writeFileSync('dist/404.html',html);
    continue;
  }
  const dir = join('dist',path.slice(1));
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,'index.html'),html);
  const images = [meta['og:image'], ...(pages[path].photos || []).map(src=>origin+'/'+src)];
  const media = images.map(src => '<image:image><image:loc>'+safe(src)+'</image:loc></image:image>').join('');
  entries.push('  <url><loc>'+url+'</loc>'+media+'</url>');
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n'+
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+
  entries.join('\n')+'\n</urlset>\n');
writeFileSync('dist/.nojekyll','');
console.log('Prerendered',entries.length,'Petvet pages.');
