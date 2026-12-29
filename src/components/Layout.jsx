import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import { usePageMeta } from '../lib/seo';

export default function Layout() {
  const {pathname,hash,key} = useLocation();
  usePageMeta(pathname);
  const main = useRef(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    const section = document.getElementById(hash.slice(1));
    if (section) {
      section.scrollIntoView({behavior:'instant'});
      section.focus({preventScroll:true});
    } else if (!first.current) {
      window.scrollTo({top:0,behavior:'instant'});
      main.current.focus({preventScroll:true});
    }
    first.current = false;
  }, [pathname,hash,key]);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main ref={main} id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  );
}
