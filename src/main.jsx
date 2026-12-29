import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/yatra-one/devanagari-400.css';
import '@fontsource-variable/noto-sans-devanagari/wght.css';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/alegreya/wght.css';
import './index.css';
import './pages/Practice.css';
import App from './App.jsx';

// Vite sets BASE_URL from `base` in vite.config. Strip the trailing slash so React
// Router gets e.g. "/petvet-care" (or undefined → root) as its basename, which
// keeps routing correct when the site is served from a GitHub Pages subfolder.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const root = document.getElementById('root');
// Static hosts can return the home document as a fallback for an extensionless path.
const pagePath = new URL(document.querySelector('link[rel="canonical"]').href).pathname;
const path = location.pathname.slice(basename?.length || 0).replace(/\/+$/, '') + '/';
if (root.hasChildNodes() && pagePath === path) hydrateRoot(root, app);
else createRoot(root).render(app);
