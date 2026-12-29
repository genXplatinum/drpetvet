import { useEffect } from 'react';
import { metadata, pathFor } from '../data/routes';
import { structuredData } from '../data/structured';

export function usePageMeta(pathname) {
  useEffect(() => {
    const path = pathFor(pathname);
    const {title,url,meta} = metadata(path);
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    for (const [key, value] of Object.entries(meta)) {
      document.querySelector('meta[name="'+key+'"],meta[property="'+key+'"]')?.setAttribute('content',value);
    }
    document.getElementById('seo-structured-data').textContent = JSON.stringify(structuredData(path));
  }, [pathname]);
}
