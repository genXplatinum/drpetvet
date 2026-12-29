import { useEffect } from 'react';
import { pages, pageUrl } from '../data/routes';

export function usePageMeta(pathname) {
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const [title,description] = pages[path] || pages['/'];
    const url = pageUrl(path);
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    for (const [key, value] of Object.entries({description,'og:title':title,'og:description':description,'og:url':url,'twitter:title':title,'twitter:description':description})) {
      document.querySelector('meta[name="'+key+'"],meta[property="'+key+'"]')?.setAttribute('content',value);
    }
  }, [pathname]);
}
