import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { pages, pageUrl } from '../src/data/routes.js';

// Serve phone, directions and message links even on a slow connection.
const outDir = resolve('node_modules/.prerender');
await build({
  logLevel:'error', publicDir:false,
  build:{ssr:'scripts/render.jsx',outDir,emptyOutDir:true,copyPublicDir:false,
    rolldownOptions:{output:{entryFileNames:'render.mjs'}}},
});
const {render} = await import(pathToFileURL(join(outDir,'render.mjs')).href);
const template = readFileSync('dist/index.html','utf8');
const root = '<div id="root"></div>';
if (!template.includes(root)) throw Error('Missing page mount point');
const safe = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for(const [path,[title,description]] of Object.entries(pages)) {
  const url = pageUrl(path);
  const values = {description,'og:title':title,'og:description':description,'og:url':url,'twitter:title':title,'twitter:description':description};
  const html = template
    .replace(/<title>.*?<\/title>/,'<title>'+safe(title)+'</title>')
    .replace(/<link rel="canonical" href="[^"]+"/,'<link rel="canonical" href="'+url+'"')
    .replace(/(<meta\s+(?:property|name)="([^"]+)"\s+content=")[^"]*"/g,
      (tag,prefix,key) => Object.hasOwn(values,key) ? prefix+safe(values[key])+'"' : tag)
    .replace(root,()=>'<div id="root">'+render(path)+'</div>');
  const dir = join('dist',path.slice(1));
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,'index.html'),html);
}
writeFileSync('dist/404.html',template);
writeFileSync('dist/.nojekyll','');
console.log('Prerendered',Object.keys(pages).length,'Petvet pages.');
